import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const { t } = useLang();

  return (
    <section className="py-24 bg-dark-2 relative overflow-hidden">
      {/* Decorative Quote Mark */}
      <div className="absolute top-20 left-10 opacity-5 pointer-events-none">
        <Quote size={300} className="text-primary-light" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.testimonials.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.testimonials.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.testimonials.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[2.5rem] relative"
            >
              <div className="flex mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={16} className="text-accent fill-accent mr-1 rtl:ml-1 rtl:mr-0" />
                ))}
              </div>
              <p className="text-lg font-semibold text-text mb-8 leading-relaxed italic">
                "{item.text}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-purple flex items-center justify-center text-lg font-black text-white mr-4 rtl:ml-4 rtl:mr-0">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-black text-text">{item.author}</h4>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-wider">{item.info}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
