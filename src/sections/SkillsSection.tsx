import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";
import { SkillCategory } from "../types";

interface SkillsSectionProps {
  categories: SkillCategory[];
}

const SkillsSection = ({ categories }: SkillsSectionProps) => {
  return (
    <section id="skills" className="py-20">
      <div className="section-shell">
        <SectionTitle title="Skills" subtitle="Technology Stack" />

        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <SkillCard key={category.category} category={category.category} skills={category.skills} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
