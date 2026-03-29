import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';

export default function Features() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-dark relative" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-light font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.features.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.features.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.features.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.features.cards.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-3xl glass-hover relative overflow-hidden group"
            >
              {/* Animated Top Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-light to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {feature.emoji}
              </div>
              <h3 className="text-xl font-black text-text mb-4">
                {feature.title}
              </h3>
              <p className="text-text-muted leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
