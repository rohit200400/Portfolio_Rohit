import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaLocationDot, FaPhone } from "react-icons/fa6";
import ContactForm from "../components/ContactForm";
import SectionTitle from "../components/SectionTitle";
import { ContactData } from "../types";

interface ContactSectionProps {
  contact: ContactData;
}

const ContactSection = ({ contact }: ContactSectionProps) => {
  return (
    <section id="contact" className="py-20">
      <div className="section-shell">
        <SectionTitle title="Contact" subtitle="Let's Connect" />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-6 sm:p-8"
          >
            <h3 className="mb-5 text-xl font-semibold text-slate-900 dark:text-slate-100">Contact Details</h3>

            <div className="space-y-4 text-sm">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
              >
                <FaEnvelope className="text-brand-500" />
                {contact.email}
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-3 text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
              >
                <FaPhone className="text-brand-500" />
                {contact.phone}
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
              >
                <FaLinkedin className="text-brand-500" />
                LinkedIn Profile
              </a>

              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-700 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
              >
                <FaGithub className="text-brand-500" />
                GitHub Profile
              </a>

              <p className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <FaLocationDot className="text-brand-500" />
                {contact.location}
              </p>
            </div>
          </motion.article>

          <ContactForm fallbackEmail={contact.email} />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
