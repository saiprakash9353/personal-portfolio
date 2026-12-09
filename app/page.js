import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { portfolioData } from "@/data/portfolio";
import { projectsData } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <Navbar
        brandName={portfolioData.personal.fullName}
        initials={portfolioData.personal.initials}
        navigation={portfolioData.navigation}
      />

      <main id="main-content">
        <Hero
          personal={portfolioData.personal}
          socials={portfolioData.socials}
        />
        <About about={portfolioData.about} />
        <Education education={portfolioData.education} />
        <Skills categories={portfolioData.skillCategories} />
        <Projects projects={projectsData} />
        <Experience learning={portfolioData.learningAndDevelopment} />
        <Achievements categories={portfolioData.achievementCategories} />
        <Contact
          personal={portfolioData.personal}
          socials={portfolioData.socials}
        />
      </main>

      <Footer
        personal={portfolioData.personal}
        socials={portfolioData.socials}
      />
      <BackToTop />
    </>
  );
}
