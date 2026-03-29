import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const { t } = useLang();
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-24 bg-dark-2 relative" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-light font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.faq.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.faq.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.faq.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {t.faq.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`glass rounded-2xl overflow-hidden transition-all duration-300 ${
                activeIndex === i ? 'border-primary-light/50 shadow-lg shadow-primary/10' : 'hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full p-6 sm:p-8 flex items-center justify-between text-left rtl:text-right"
              >
                <div className="flex items-center">
                  <span className="text-primary-light font-black mr-4 rtl:ml-4 rtl:mr-0 text-xl">Q.</span>
                  <span className="text-lg font-bold text-text">{item.q}</span>
                </div>
                <div className="shrink-0 ml-4 rtl:mr-4 rtl:ml-0">
                  {activeIndex === i ? <ChevronUp className="text-primary-light" /> : <ChevronDown className="text-text-muted" />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-8 sm:px-8 sm:pb-10 pl-14 rtl:pr-14 rtl:pl-0">
                      <p className="text-text-muted leading-relaxed text-lg">
                        {item.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
