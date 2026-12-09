import { galleryCatalog, galleryHeadings } from '@/src/data/gallery';
import Gallery from './gallery';

export default function MomentsPage() {
  return <Gallery catalog={galleryCatalog} headings={galleryHeadings} />;
}
