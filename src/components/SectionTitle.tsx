import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle: string;
}

const SectionTitle = ({ title, subtitle }: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4 }}
      className="mb-10"
    >
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-brand-500 dark:text-brand-300">
        {subtitle}
      </p>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">{title}</h2>
      <div className="mt-3 h-1 w-24 rounded-full bg-gradient-to-r from-brand-500 to-accent-500" />
    </motion.div>
  );
};

export default SectionTitle;
