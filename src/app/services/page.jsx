import ServiceTop from "../../components/services/ServiceTop";
import Service from "../../components/about/Services";
import ServiceProcess from "../../components/services/ServiceProcess";
import { buildPageMetadata } from "../../utils/metadataHelper";

export const metadata = buildPageMetadata("services");

export default function ServicesPage() {
  return (
    <>
      <ServiceTop />
      <Service />
      <ServiceProcess />
    </>
  );
}
