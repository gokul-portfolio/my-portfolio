import ProjectDetailMain from "../../../components/projects/ProjectDetailMain";
import ProjectGallery from "../../../components/projects/ProjectGallery";
import projectsContent from "../../../content/projects.json";
import { buildPageMetadata } from "../../../utils/metadataHelper";

export async function generateStaticParams() {
  return (projectsContent.items || []).map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = (projectsContent.items || []).find((item) => item.slug === slug);

  if (!project) {
    return buildPageMetadata("projectDetail");
  }

  return buildPageMetadata("projectDetail", {
    title: `${project.title} | Gokul Portfolio`,
    description: project.description,
    ogTitle: `${project.title} | Gokul Portfolio`,
    ogDescription: project.description,
  });
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = (projectsContent.items || []).find((item) => item.slug === slug);

  return (
    <>
      <ProjectDetailMain project={project} />
      {project?.screenshots?.length > 0 && (
        <ProjectGallery images={project.screenshots} title={project.title} />
      )}
    </>
  );
}
