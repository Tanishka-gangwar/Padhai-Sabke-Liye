import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { CONTENT } from './data/content';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchSection from './components/SearchSection';
import SubjectsSection from './components/SubjectsSection';
import WhySection from './components/WhySection';
import PopularSection from './components/PopularSection';
import MissionSection from './components/MissionSection';
import StorySection from './components/StorySection';
import SubjectModal from './components/SubjectModal';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('psl_lang') || 'hinglish';
    } catch {
      return 'hinglish';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    try {
      localStorage.setItem('psl_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'hindi' ? 'hi' : 'en';
  }, [lang]);

  useEffect(() => {
    const ids = ['home', 'subjects', 'why', 'maqsad', 'story'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const content = CONTENT[lang] || CONTENT.hinglish;

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />

      <Navbar
        lang={lang}
        setLang={setLang}
        content={content}
        activeSection={activeSection}
      />

      <Hero content={content} />

      <main>
        <SearchSection
          content={content}
          onSelectSubject={setSelectedSubject}
        />

        <SubjectsSection
          content={content}
          onSelectSubject={setSelectedSubject}
        />

        <WhySection content={content} />

        <PopularSection
          content={content}
          onSelectSubject={setSelectedSubject}
        />

        <MissionSection content={content} />

        <StorySection content={content} />
      </main>

      <Footer content={content} activeSection={activeSection} />

      <SubjectModal
        subject={selectedSubject}
        content={content}
        onClose={() => setSelectedSubject(null)}
      />
    </MotionConfig>
  );
}
