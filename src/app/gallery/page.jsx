import GalleryHead from "../../components/gallery/GalleryHead";
import GalleryMain from "../../components/gallery/GalleryMain";
import { buildPageMetadata } from "../../utils/metadataHelper";

export const metadata = buildPageMetadata("gallery");

export default function GalleryPage() {
  return (
    <>
      <GalleryHead />
      <GalleryMain />
    </>
  );
}
