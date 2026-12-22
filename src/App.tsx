import { LazyMotion, MotionConfig } from 'motion/react';
import { useReveal } from './components/useReveal';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Experience';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Navbar } from './sections/Navbar';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

const loadMotionFeatures = () => import('./components/motionFeatures').then((mod) => mod.default);

export default function App() {
  useReveal();

  // LazyMotion keeps the animation bundle small; reducedMotion="user" honours the OS setting
  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
    </LazyMotion>
  );
}
