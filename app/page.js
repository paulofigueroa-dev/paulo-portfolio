import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { Stats, Services, Stack, About, Process, Why } from '@/components/Sections';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <Services />
        <Projects />
        <Stack />
        <About />
        <Process />
        <Why />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
