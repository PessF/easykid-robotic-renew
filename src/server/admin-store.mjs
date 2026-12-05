import crypto from 'node:crypto';
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';

export const dataDir = path.resolve(process.env.EASYKIDS_DATA_DIR || '.easykids-data');
export const uploadDir = path.join(dataDir, 'media');
let database;
// Admin and uploaded media are paused for this release.
// export const localAdminEnabled = process.env.VERCEL !== '1';
export const localAdminEnabled = false;
export function hasPublishedStore() {
  return localAdminEnabled && (Boolean(database) || existsSync(path.join(dataDir, 'admin.sqlite')));
}

export function db() {
  if (!localAdminEnabled) throw Error('Local admin storage requires a persistent filesystem');
  if (database) return database;
  const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
  mkdirSync(uploadDir, { recursive: true, mode: 0o700 });
  const connection = new DatabaseSync(path.join(dataDir, 'admin.sqlite'));
  connection.exec(`
    PRAGMA busy_timeout=5000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS users(name TEXT PRIMARY KEY, salt BLOB NOT NULL, hash BLOB NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, name TEXT REFERENCES users(name) ON DELETE CASCADE, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts(name TEXT PRIMARY KEY, count INTEGER NOT NULL, until INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS media(id INTEGER PRIMARY KEY, filename TEXT UNIQUE NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL);
  `);
  database = connection;
  return database;
}

function passwordHash(password, salt) {
  return crypto.argon2Sync('argon2id', {message: password, nonce: salt, parallelism: 1, memory: 19456, passes: 2, tagLength: 32});
}
function digest(token) { return createHash('sha256').update(token).digest('hex'); }

export function setPassword(name, password) {
  if (!/^[a-z0-9_.-]{1,40}$/.test(name) || password.length < 12 || password.length > 128) throw Error('ใช้ชื่อ a-z, 0-9, _, . หรือ - และรหัสผ่าน 12–128 ตัวอักษร');
  const salt = randomBytes(16);
  const hash = passwordHash(password, salt);
  const conn = db();
  conn.exec('BEGIN IMMEDIATE');
  try {
    conn.prepare('INSERT OR REPLACE INTO users VALUES(?,?,?)').run(name, salt, hash);
    conn.prepare('DELETE FROM sessions WHERE name=?').run(name);
    conn.prepare('DELETE FROM attempts WHERE name=?').run(name);
    conn.exec('COMMIT');
  } catch (error) { conn.exec('ROLLBACK'); throw error; }
}

export function login(name, password) {
  if (!localAdminEnabled) return null;
  const now = Date.now();
  const conn = db();
  const user = conn.prepare('SELECT * FROM users WHERE name=?').get(name);
  // Unknown accounts share one bucket to keep both CPU and storage bounded.
  const bucket = user ? name : '*';
  conn.prepare('DELETE FROM attempts WHERE until<=?').run(now);
  const attempt = conn.prepare('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(name) DO UPDATE SET count=count+1 RETURNING count').get(bucket, now + 15*60_000);
  if (attempt.count > 8) return null;
  const hash = passwordHash(password, user?.salt || Buffer.alloc(16));
  if (!user || !timingSafeEqual(hash, user.hash)) return null;
  const token = randomBytes(32).toString('hex');
  conn.prepare('DELETE FROM attempts WHERE name=?').run(bucket);
  conn.prepare('DELETE FROM sessions WHERE expires<=?').run(now);
  conn.prepare('INSERT INTO sessions VALUES(?,?,?)').run(digest(token), name, now + 8*3600_000);
  return token;
}
export function activeUser(token) {
  return token && hasPublishedStore() && db().prepare('SELECT name FROM sessions WHERE token=? AND expires>?').get(digest(token), Date.now())?.name;
}
export function logout(token) {
  if (token && hasPublishedStore()) db().prepare('DELETE FROM sessions WHERE token=?').run(digest(token));
}
export function bannerUrl() {
  const row = hasPublishedStore() && db().prepare("SELECT filename FROM media WHERE kind='banner' ORDER BY id DESC LIMIT 1").get();
  return row ? '/media?file=' + row.filename : '/videos/ek-videonologohero1.mp4';
}
export function publishedPhotos() {
  if (!hasPublishedStore()) return [];
  return db().prepare("SELECT id, filename, kind, title FROM media WHERE kind IN ('event','rewards') ORDER BY id DESC").all().map(row => {
    const url = '/media?file=' + row.filename;
    return { id: -Number(row.id), title: String(row.title), kind: String(row.kind), thumbnail: url, text: '', images: [url] };
  });
}
