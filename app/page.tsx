import { Navbar } from "@/components/navigation/Navbar";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { SectionPlaceholder } from "@/components/sections/SectionPlaceholder";
import { SECTION_PLACEHOLDERS } from "@/data/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        {SECTION_PLACEHOLDERS.map((section) => (
          <SectionPlaceholder key={section.id} {...section} />
        ))}
      </main>
    </>
  );
}
