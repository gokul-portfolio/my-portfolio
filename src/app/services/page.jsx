import ServiceTop from "../../components/services/ServiceTop";
import Service from "../../components/about/Services";
import { buildPageMetadata } from "../../utils/metadataHelper";

export const metadata = buildPageMetadata("services");

export default function ServicesPage() {
  return (
    <>
      <ServiceTop />
      <Service />
    </>
  );
}
