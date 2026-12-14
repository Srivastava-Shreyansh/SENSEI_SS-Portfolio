import { useCallback, useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsAndAbout from './components/SkillsAndAbout';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ResumeSection from './components/ResumeSection';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('portfolio-theme');
        if (saved === 'light' || saved === 'dark') return saved;
      } catch {
        // Ignore storage errors in restricted browsing modes.
      }
    }
    return 'dark';
  });

  const [heroReady, setHeroReady] = useState(false);

  const handleRevealStart = useCallback(() => {
    setHeroReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Preloader theme={theme} onRevealStart={handleRevealStart} />
      <CustomCursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero ready={heroReady} />
        <SkillsAndAbout />
        <ProjectsSection />
        <AchievementsSection />
        <ResumeSection />
      </main>
      <Footer />
    </div>
  );
}
