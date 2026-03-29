import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { LanguageProvider } from './context/LanguageContext';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Problem from './components/Problem';
import Features from './components/Features';
import Programs from './components/Programs';
import HowItWorks from './components/HowItWorks';
import AgeGroups from './components/AgeGroups';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import About from './components/About';
import FAQ from './components/FAQ';
import Pricing from './components/Pricing';
import CTABanner from './components/CTABanner';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-dark overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-light z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <TrustBar />
        <Problem />
        <Features />
        <Programs />
        <HowItWorks />
        <AgeGroups />
        <Projects />
        <Testimonials />
        <About />
        <FAQ />
        <Pricing />
        <CTABanner />
        <Contact />
      </main>

      <Footer />

      {/* Floating WhatsApp Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => window.open('https://wa.me/971500000000', '_blank')}
        className="fixed bottom-8 right-8 z-40 w-16 h-16 bg-accent-green text-white rounded-full flex items-center justify-center shadow-2xl shadow-accent-green/20 group"
      >
        <div className="absolute inset-0 rounded-full bg-accent-green animate-ping opacity-20" />
        <MessageCircle size={32} />
      </motion.button>

      {/* Back to Top Button */}
      <motion.button
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: showBackToTop ? 0 : -100, opacity: showBackToTop ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToTop}
        className="fixed bottom-8 left-8 z-40 w-12 h-12 bg-white/5 backdrop-blur-md border border-white/10 text-text rounded-full flex items-center justify-center shadow-xl"
      >
        <ArrowUp size={24} />
      </motion.button>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
