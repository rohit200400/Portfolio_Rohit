import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { CertificationItem, EducationItem, TrainingItem } from "../types";

interface EducationSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
  trainingPrograms: TrainingItem[];
}

const EducationSection = ({ education, certifications, trainingPrograms }: EducationSectionProps) => {
  return (
    <section id="education" className="py-20">
      <div className="section-shell">
        <SectionTitle title="Education & Certifications" subtitle="Credentials" />

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-6"
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Education</h3>
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              {education.map((item) => (
                <div key={item.title}>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</p>
                  <p>{item.institution}</p>
                  <p className="text-slate-500 dark:text-slate-400">{item.duration}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="glass-panel p-6"
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Certifications</h3>
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              {certifications.map((item) => (
                <div key={item.name}>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{item.name}</p>
                  <p>{item.issuer}</p>
                  <p className="text-slate-500 dark:text-slate-400">{item.year}</p>
                </div>
              ))}
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass-panel p-6"
          >
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">Training Programs</h3>
            <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
              {trainingPrograms.map((item) => (
                <div key={item.name}>
                  <p className="font-semibold text-slate-900 dark:text-slate-100">{item.name}</p>
                  <p>{item.provider}</p>
                  <p className="text-slate-500 dark:text-slate-400">{item.year}</p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
