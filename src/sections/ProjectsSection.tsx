import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { ProjectItem } from "../types";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  return (
    <section id="projects" className="py-20">
      <div className="section-shell">
        <SectionTitle title="Projects" subtitle="Selected Work" />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
