import Navbar from "./components/Navbar";
import { portfolioData } from "./data/portfolioData";
import { useTheme } from "./hooks/useTheme";
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import EducationSection from "./sections/EducationSection";
import ExperienceSection from "./sections/ExperienceSection";
import FooterSection from "./sections/FooterSection";
import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";

const App = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative overflow-x-hidden bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar navItems={portfolioData.navItems} isDarkMode={theme === "dark"} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection hero={portfolioData.hero} />
        <AboutSection about={portfolioData.about} />
        <SkillsSection categories={portfolioData.skillCategories} />
        <ExperienceSection experience={portfolioData.experience} />
        <ProjectsSection projects={portfolioData.projects} />
        <EducationSection
          education={portfolioData.education}
          certifications={portfolioData.certifications}
          trainingPrograms={portfolioData.trainingPrograms}
        />
        <ContactSection contact={portfolioData.contact} />
      </main>

      <FooterSection socialLinks={portfolioData.socialLinks} />
    </div>
  );
};

export default App;
