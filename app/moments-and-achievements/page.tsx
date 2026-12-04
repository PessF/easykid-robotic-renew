import { readHeadings } from '@/src/server/gallery-headings';
import Gallery from './gallery';
import { readCatalog } from '@/src/server/gallery';

export const dynamic = 'force-dynamic';

export default function MomentsPage() {
  return <Gallery catalog={readCatalog()} headings={readHeadings()} />;
}