import ContactUs from "../../components/contact/ContactUs";
import { buildPageMetadata } from "../../utils/metadataHelper";

export const metadata = buildPageMetadata("contact");

export default function ContactPage() {
  return <ContactUs />;
}
