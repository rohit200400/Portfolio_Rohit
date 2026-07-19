import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { AboutData } from "../types";

interface AboutSectionProps {
  about: AboutData;
}

const AboutSection = ({ about }: AboutSectionProps) => {
  return (
    <section id="about" className="py-20">
      <div className="section-shell">
        <SectionTitle title="About Me" subtitle="Who I Am" />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-7"
          >
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">{about.summary}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Experience
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{about.yearsOfExperience}</p>
              </div>
              <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800/70">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Core Focus
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-slate-100">Scalable .NET Solutions</p>
              </div>
            </div>
          </motion.article>

          <div className="space-y-6">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="glass-panel p-7"
            >
              <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Key Strengths</h3>
              <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {about.strengths.map((strength) => (
                  <p key={strength}>- {strength}</p>
                ))}
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="glass-panel p-7"
            >
              <h3 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">Technologies Overview</h3>
              <div className="flex flex-wrap gap-2">
                {about.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 dark:bg-brand-900/40 dark:text-brand-200"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
