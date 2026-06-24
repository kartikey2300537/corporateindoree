/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import ParticleBackground from './components/ParticleBackground';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedLocations from './components/FeaturedLocations';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PostJobModal from './components/PostJobModal';
import { Job } from './types';

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [activeSection, setActiveSection] = useState('hero');
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);

  // Fetch active job listings from custom full stack Express server
  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      if (res.ok) {
        const data = await res.json();
        setJobs(data);
      }
    } catch (err) {
      console.error('Failed to connect to backend job APIs:', err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Smooth scroll helper
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  // Intersection Observer to track scroll positions and update active navbar state
  useEffect(() => {
    const sections = ['hero', 'features', 'about'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the sweet spot of viewport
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

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black antialiased overflow-x-hidden">
      {/* Loading screen */}
      <LoadingScreen />

      {/* Floating high-fidelity backgrounds */}
      <ParticleBackground />
      <CursorGlow />

      {/* Sticky navigation */}
      <Navbar
        onNavigate={handleScrollToSection}
        activeSection={activeSection}
      />

      {/* Core Landings Page Sections */}
      <main>
        {/* Welcome Section */}
        <Hero
          onExploreJobs={() => handleScrollToSection('features')}
          onPostJobClick={() => setIsPostJobOpen(true)}
        />

        {/* Live Counters */}
        <Stats />

        {/* Core Capabilities */}
        <Features />

        {/* Corporate Profile Narrative */}
        <About />

        {/* Translucent glass facts */}
        <WhyChooseUs />

        {/* Active Corridors Map and Cards */}
        <FeaturedLocations />

        {/* Secondary Landing CTA */}
        <CTA
          onFindJobs={() => handleScrollToSection('features')}
          onGetStarted={() => handleScrollToSection('features')}
        />
      </main>

      {/* Footer Navigation */}
      <Footer onNavigate={handleScrollToSection} />

      {/* Recruiter Job Posting Portal */}
      <PostJobModal
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
        onJobCreated={fetchJobs}
      />
    </div>
  );
}
