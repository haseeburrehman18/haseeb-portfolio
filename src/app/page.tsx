import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Skills } from "@/sections/skills";
import { Experience } from "@/sections/experience";
import { Projects } from "@/sections/projects";
import { GitHubSection } from "@/sections/github";
import { Education } from "@/sections/education";
import { Contact } from "@/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        {/* <GitHubSection /> */}
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
