import { motion } from "framer-motion";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { ProjectItem } from "../types";

interface ProjectCardProps {
  project: ProjectItem;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4 }}
      className="glass-panel overflow-hidden transition hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative h-44 bg-gradient-to-br from-brand-600/85 via-brand-500/75 to-accent-600/80 p-5">
        <div className="absolute inset-0 bg-mesh opacity-60" />
        <div className="relative flex h-full items-end">
          <span className="rounded-md border border-white/35 bg-slate-900/45 px-2 py-1 text-xs font-medium text-slate-100">
            {project.imageLabel}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{project.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
          >
            <FaGithub className="text-base" />
            GitHub
          </a>
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-brand-500"
          >
            <FaArrowUpRightFromSquare className="text-xs" />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
