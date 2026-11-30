import AboutPageClient from "../../components/about/AboutPageClient";
import { buildPageMetadata } from "../../utils/metadataHelper";

export const metadata = buildPageMetadata("about");

export default function AboutPage() {
  return <AboutPageClient />;
}
