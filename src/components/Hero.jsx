import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const { t, isAr } = useLang();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ 
            y: [0, -40, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0]
          }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ 
            y: [0, 40, 0],
            scale: [1, 1.2, 1],
            rotate: [0, -10, 0]
          }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ 
            x: [-20, 20, -20],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-dark-2/50 z-[-1]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-xs sm:text-sm font-black tracking-wide uppercase">
              {t.hero.badge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-6xl lg:text-8xl font-black text-text leading-[1.1] mb-6">
            {t.hero.headline} <br />
            <span className="text-gradient">{t.hero.highlightWord}</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto text-lg sm:text-xl text-text-muted mb-10 leading-relaxed">
            {t.hero.sub}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 rtl:space-x-reverse mb-20">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-gradient-purple px-10 py-4 rounded-full text-lg font-black text-white shadow-xl shadow-primary/30 flex items-center justify-center group"
            >
              {t.hero.btn1}
              <ArrowRight className={`ml-2 rtl:mr-2 rtl:ml-0 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1`} size={20} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#programs').scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-white/5 border border-white/10 backdrop-blur-md px-10 py-4 rounded-full text-lg font-black text-text hover:bg-white/10 transition-all flex items-center justify-center"
            >
              <Play className="mr-2 rtl:ml-2 rtl:mr-0 text-accent" size={18} fill="currentColor" />
              {t.hero.btn2}
            </motion.button>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-white/5"
          >
            {[
              { label: t.hero.stat1Label, val: "500+" },
              { label: t.hero.stat2Label, val: "1.2k" },
              { label: t.hero.stat3Label, val: "15+" },
              { label: t.hero.stat4Label, val: "98%" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-gradient mb-1">{stat.val}</div>
                <div className="text-xs sm:text-sm font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
