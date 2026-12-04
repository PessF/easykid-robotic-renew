import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { setPassword } from '../src/server/admin-store.mjs';

const name = process.argv[2]?.trim().toLowerCase();
if (!name || !process.stdin.isTTY) throw Error('Run in a terminal: node scripts/admin-account.mjs USERNAME');
const silent = new Writable({write(_chunk, _encoding, done) { done(); }});
const input = createInterface({ input: process.stdin, output: silent, terminal: true });
try {
  process.stdout.write('New password (12–128 characters, hidden): ');
  const first = await input.question('');
  process.stdout.write('\nConfirm password: ');
  if (await input.question('') !== first) throw Error('Passwords do not match');
  setPassword(name, first);
  console.log('\nAccount saved. Previous sessions revoked.');
} finally { input.close(); }
