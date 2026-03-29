import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';

export default function AgeGroups() {
  const { t } = useLang();

  const colors = [
    "border-accent/20 bg-accent/5 text-accent",
    "border-primary-light/20 bg-primary-light/5 text-primary-light",
    "border-accent-green/20 bg-accent-green/5 text-accent-green",
  ];

  return (
    <section className="py-24 bg-dark-2 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.ages.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.ages.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.ages.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {t.ages.groups.map((group, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-[2.5rem] border ${colors[i]} transition-all duration-300`}
            >
              <div className="text-6xl mb-8">{group.emoji}</div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-text">{group.name}</h3>
                <span className="px-4 py-1 rounded-full bg-white/10 text-xs font-black uppercase tracking-wider text-text">
                  {group.range}
                </span>
              </div>
              <p className="text-text-muted mb-8 leading-relaxed text-lg">
                {group.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.tools.map((tool, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-text-muted">
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
