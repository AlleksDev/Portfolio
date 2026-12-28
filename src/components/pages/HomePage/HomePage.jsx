import HeroSection from '../../organisms/HeroSection/HeroSection'
import AboutSection from '../../organisms/AboutSection/AboutSection'
import ExperienceSection from '../../organisms/ExperienceSection/ExperienceSection'
import ProjectsSection from '../../organisms/ProjectsSection/ProjectsSection'
import SkillsSection from '../../organisms/SkillsSection/SkillsSection'
import ContactSection from '../../organisms/ContactSection/ContactSection'

export default function HomePage({ category, onCategory }) {
  return (
    <>
      <HeroSection />
      <ProjectsSection category={category} onCategory={onCategory} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </>
  )
}
