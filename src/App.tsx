import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { CanvasBackground } from './components/CanvasBackground';
import { Home } from './components/Home';
import { AboutMe } from './components/AboutMe';
import { SkillsTools } from './components/SkillsTools';
import { Experience } from './components/Experience';
import { Work } from './components/Work';
import { Contact } from './components/Contact';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  // Intersection Observer to update the current section automatically when scrolling
  useEffect(() => {
    if (isLoading) return;

    const sections = document.querySelectorAll('section[id]');
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // triggers when the section enters the center area of the screen
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [isLoading]);

  const handleExplore = () => {
    const element = document.getElementById('about');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] overflow-x-hidden selection:bg-[#C5A880] selection:text-[#0A0A0A]">
      {/* 1. Loading Camera Viewfinder Click Animation (Unmounted when complete) */}
      {isLoading ? (
        <Loader onComplete={() => setIsLoading(false)} />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative min-h-screen flex flex-col justify-between"
        >
          {/* Transparent Glass Sticky Navbar */}
          <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

          {/* Interactive 3D Canvas Particles Backdrop */}
          <CanvasBackground />

          {/* Full Screen Background Video Overlay */}
          <div className="fixed inset-0 w-full h-full z-0 overflow-hidden">
            <video
              className="w-full h-full object-cover pointer-events-none"
              autoPlay
              loop
              muted
              playsInline
              src="/3d_video.mp4"
              onError={(e) => {
                const target = e.target as HTMLVideoElement;
                target.style.display = 'none';
              }}
            />

            {/* Premium dimming overlay to guarantee readability of content */}
            <motion.div
              className="absolute inset-0 bg-[#0A0A0A]"
              animate={{
                opacity: activeSection === 'home' ? 0.35 : 0.85,
              }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />

            {/* Cinematic subtle grid backdrop overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(18,18,18,0.08)_1px,transparent_1px)] bg-[size:30px_30px] opacity-25" />
          </div>

          {/* Vertical Stacked Scrolling Sections */}
          <main className="relative z-10 w-full">
            <section id="home" className="min-h-screen flex items-center justify-end">
              <Home onExplore={handleExplore} />
            </section>
            
            <section id="about" className="min-h-screen flex items-center justify-center py-20 border-t border-white/5">
              <AboutMe />
            </section>
            
            <section id="skills" className="min-h-screen flex items-center justify-center py-20 border-t border-white/5">
              <SkillsTools />
            </section>
            
            <section id="experience" className="min-h-screen flex items-center justify-center py-20 border-t border-white/5">
              <Experience />
            </section>
            
            <section id="work" className="min-h-screen flex items-center justify-center py-20 border-t border-white/5">
              <Work />
            </section>
            
            <section id="contact" className="min-h-screen flex items-center justify-center py-20 border-t border-white/5">
              <Contact />
            </section>
          </main>

          {/* Luxury Footer */}
          <footer className="relative z-10 w-full py-6 border-t border-white/5 bg-[#0A0A0A]/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center text-[10px] text-white/30 tracking-widest uppercase font-mono gap-4">
              <span>© {new Date().getFullYear()} JAGADEESH BHEEMALINGAM</span>
              <span className="text-[#C5A880]/70">Founder of Flash Growth</span>
              <span>Mohan Babu University</span>
            </div>
          </footer>
        </motion.div>
      )}
    </div>
  );
};

export default App;
