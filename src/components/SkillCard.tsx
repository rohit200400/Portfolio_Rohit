import { motion } from "framer-motion";

interface SkillCardProps {
  category: string;
  skills: string[];
}

const SkillCard = ({ category, skills }: SkillCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35 }}
      className="glass-panel p-6 transition hover:-translate-y-1 hover:shadow-glow"
    >
      <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">{category}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 dark:border-brand-700/80 dark:bg-brand-900/40 dark:text-brand-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

export default SkillCard;
