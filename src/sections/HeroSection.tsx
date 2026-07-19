import { motion } from "framer-motion";
import { fallbackProfileImage, profileImage } from "../assets/profileImage";
import { HeroData } from "../types";

interface HeroSectionProps {
  hero: HeroData;
}

const getGoogleDriveFileId = (url: string): string | null => {
  const byPath = url.match(/\/file\/d\/([^/]+)/);
  if (byPath?.[1]) {
    return byPath[1];
  }

  const byQuery = url.match(/[?&]id=([^&]+)/);
  if (byQuery?.[1]) {
    return byQuery[1];
  }

  return null;
};

const buildResumeHref = (resumeUrl: string): string => {
  if (!resumeUrl) {
    return "#";
  }

  if (resumeUrl.includes("drive.google.com")) {
    const fileId = getGoogleDriveFileId(resumeUrl);
    if (fileId) {
      return `https://drive.google.com/uc?export=download&id=${fileId}`;
    }
  }

  return resumeUrl;
};

const HeroSection = ({ hero }: HeroSectionProps) => {
  const resumeHref = buildResumeHref(hero.resumeUrl);
  const isExternalResume = /^https?:\/\//i.test(resumeHref);
  const shouldOpenInNewTab = hero.resumeOpenInNewTab ?? isExternalResume;

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="absolute inset-0 bg-mesh" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/5 via-transparent to-slate-900/15 dark:from-slate-950/30 dark:to-slate-950/70" />

      <div className="section-shell relative grid items-center gap-10 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-brand-500 dark:text-brand-300">
            Professional Portfolio
          </p>
          <h1 className="text-4xl font-bold leading-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl">
            {hero.name}
          </h1>
          <p className="mt-4 text-xl font-semibold text-accent-600 dark:text-accent-500">{hero.title}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={resumeHref}
              target={shouldOpenInNewTab ? "_blank" : undefined}
              rel={shouldOpenInNewTab ? "noreferrer" : undefined}
              download={!isExternalResume ? (hero.resumeDownloadFileName ?? true) : undefined}
              className="inline-flex items-center rounded-md bg-gradient-to-r from-brand-600 to-accent-600 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Download Resume
            </a>
            <a
              href={hero.contactAnchor}
              className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="glass-panel relative h-96 overflow-hidden rounded-3xl p-6">
            <div className="absolute -left-16 -top-16 h-44 w-44 rounded-full bg-brand-500/30 blur-2xl" />
            <div className="absolute -bottom-14 -right-14 h-44 w-44 rounded-full bg-accent-500/30 blur-2xl" />
            <div className="relative h-full overflow-hidden rounded-2xl border border-slate-300/70 bg-slate-100/70 dark:border-slate-700/70 dark:bg-slate-900/70">
              <img
                src={profileImage}
                alt={`${hero.name} profile`}
                className="h-full w-full object-cover object-center"
                loading="eager"
                onError={(event) => {
                  event.currentTarget.src = fallbackProfileImage;
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
