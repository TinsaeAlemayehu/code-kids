import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';

export default function Problem() {
  const { t } = useLang();

  const cards = [
    { ...t.problem.card1, color: "border-accent-red/20 bg-accent-red/5" },
    { ...t.problem.card2, color: "border-accent-red/20 bg-accent-red/5" },
    { ...t.problem.card3, color: "border-accent-red/20 bg-accent-red/5" },
  ];

  return (
    <section className="py-24 bg-dark-2 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-red font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.problem.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.problem.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.problem.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl border ${card.color} transition-all duration-300 group`}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {card.emoji}
              </div>
              <p className="text-xl font-bold italic text-text mb-4 leading-relaxed">
                "{card.quote}"
              </p>
              <p className="text-text-muted leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
