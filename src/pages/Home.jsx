import Hero from '../components/Hero.jsx';
import AboutSection from '../components/AboutSection.jsx';
import EducationSection from '../components/EducationSection.jsx';
import ProjectsSection from '../components/ProjectsSection.jsx';
import ExperienceSection from '../components/ExperienceSection.jsx';
import ContactSection from '../components/ContactSection.jsx';
import FooterMain from '../components/FooterMain.jsx';

function HrDivider() {
  return (
    <hr className="mx-[80px] my-[40px] h-[1px] border-0 bg-[#19278f]" />
  );
}

function Home() {
  return (
    <>
      <Hero />
      <HrDivider />
      <AboutSection />
      <HrDivider />
      <EducationSection />
      <HrDivider />
      <ProjectsSection />
      <HrDivider />
      <ExperienceSection />
      <HrDivider />
      <ContactSection />
      <FooterMain />
    </>
  );
}

export default Home;


