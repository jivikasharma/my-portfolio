import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationAchievementsSection } from './components/EducationAchievementsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SaiContributionsSection } from './components/SaiContributionsSection';
import { SkillsSection } from './components/SkillsSection';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('jivika-portfolio-theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('jivika-portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('jivika-portfolio-theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <SaiContributionsSection />
        <ProjectsSection />
        <EducationAchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
