import { motion } from "framer-motion";
import { ExperienceItem } from "../types";

interface TimelineItemProps {
  item: ExperienceItem;
}

const TimelineItem = ({ item }: TimelineItemProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="relative pl-8"
    >
      <span className="absolute left-0 top-1 h-4 w-4 rounded-full border-4 border-brand-600 bg-slate-100 dark:bg-slate-950" />
      <div className="glass-panel p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.role}</h3>
            <p className="text-sm font-medium text-brand-600 dark:text-brand-300">{item.company}</p>
          </div>
          <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {item.duration}
          </span>
        </div>

        <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          {item.responsibilities.map((responsibility) => (
            <p key={responsibility}>• {responsibility}</p>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-brand-200/70 bg-brand-50/80 p-4 dark:border-brand-700/70 dark:bg-brand-900/30">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
            Key Achievements
          </p>
          <div className="space-y-2 text-sm text-brand-800 dark:text-brand-200">
            {item.achievements.map((achievement) => (
              <p key={achievement}>- {achievement}</p>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default TimelineItem;
