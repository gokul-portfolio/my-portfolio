import ProjectShowCase from "../../components/projects/ProjectShowCase";
import { buildPageMetadata } from "../../utils/metadataHelper";

export const metadata = buildPageMetadata("projects");

export default function ProjectsPage() {
  return <ProjectShowCase />;
}
