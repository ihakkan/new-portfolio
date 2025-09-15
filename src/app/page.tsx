import About from '@/components/sections/about';
import Certifications from '@/components/sections/certifications';
import Contact from '@/components/sections/contact';
import Education from '@/components/sections/education';
import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';
import Skills from '@/components/sections/skills';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
    </main>
  );
}
