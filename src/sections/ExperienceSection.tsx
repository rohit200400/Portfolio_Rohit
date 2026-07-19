import SectionTitle from "../components/SectionTitle";
import TimelineItem from "../components/TimelineItem";
import { ExperienceItem } from "../types";

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

const ExperienceSection = ({ experience }: ExperienceSectionProps) => {
  return (
    <section id="experience" className="py-20">
      <div className="section-shell">
        <SectionTitle title="Experience" subtitle="Career Journey" />

        <div className="relative ml-2 border-l border-slate-300 pl-6 dark:border-slate-700">
          <div className="space-y-8">
            {experience.map((item) => (
              <TimelineItem key={`${item.company}-${item.role}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
