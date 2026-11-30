import HomePageClient from "../components/home/HomePageClient";
import { buildPageMetadata } from "../utils/metadataHelper";

export const metadata = buildPageMetadata("home");

export default function HomePage() {
  return <HomePageClient />;
}
