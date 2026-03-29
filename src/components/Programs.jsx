import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { programsData } from '../data/programs';
import { CheckCircle2, Clock, ArrowRight } from 'lucide-react';

export default function Programs() {
  const { t, isAr } = useLang();

  return (
    <section className="py-24 bg-dark-2 relative" id="programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.programs.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.programs.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.programs.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {programsData.map((prog, i) => {
            const content = t.programs.items[i];
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-[2rem] overflow-hidden flex flex-col h-full"
              >
                <div className="p-8 sm:p-10 flex-grow">
                  <div className="flex items-center justify-between mb-8">
                    <div className="text-5xl">{prog.icon}</div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${prog.accentColor}`}>
                      {isAr ? prog.ageAr : prog.ageEn}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-text mb-4">
                    {content.name}
                  </h3>
                  <p className="text-text-muted mb-8 leading-relaxed">
                    {content.desc}
                  </p>

                  <div className="space-y-4 mb-8">
                    {content.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle2 className="text-accent-green mr-3 rtl:ml-3 rtl:mr-0 mt-1 shrink-0" size={18} />
                        <span className="text-text font-semibold">{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-accent-green/10 border border-accent-green/20 p-5 rounded-2xl mb-8">
                    <p className="text-accent-green font-bold flex items-center">
                      <span className="text-xl mr-2 rtl:ml-2 rtl:mr-0">🎯</span>
                      {content.result}
                    </p>
                  </div>

                  <div className="flex items-center text-text-muted font-bold mb-8">
                    <Clock className="mr-2 rtl:ml-2 rtl:mr-0" size={18} />
                    {content.duration}
                  </div>
                </div>

                <div className="p-8 pt-0 mt-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
                    className={`w-full py-4 rounded-2xl font-black text-white shadow-lg flex items-center justify-center group bg-gradient-to-r ${prog.color}`}
                  >
                    {content.cta}
                    <ArrowRight className="ml-2 rtl:mr-2 rtl:ml-0 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" size={20} />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
