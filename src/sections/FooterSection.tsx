import { FaArrowUp, FaHeart } from "react-icons/fa6";
import { SocialLink } from "../types";

interface FooterSectionProps {
  socialLinks: SocialLink[];
}

const FooterSection = ({ socialLinks }: FooterSectionProps) => {
  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <div className="section-shell flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} Rohit Chaudhary. Crafted with <FaHeart className="mx-1 inline text-rose-500" /> for quality software.
        </p>

        <div className="flex items-center gap-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              aria-label={link.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-400 dark:hover:text-brand-300"
            >
              <link.icon />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white transition hover:bg-brand-500"
          >
            <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
