import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';

export default function Projects() {
  const { t } = useLang();

  const gradients = [
    "from-blue-600 to-indigo-600",
    "from-emerald-600 to-teal-600",
    "from-orange-600 to-rose-600",
    "from-purple-600 to-pink-600",
  ];

  const emojis = ["🚀", "🌍", "🤖", "🏠"];

  return (
    <section className="py-24 bg-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-light font-black uppercase tracking-[0.2em] text-sm"
          >
            {t.projects.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-text mt-4 mb-6"
          >
            {t.projects.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-text-muted text-lg"
          >
            {t.projects.sub}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.projects.items.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-3xl overflow-hidden glass-hover group"
            >
              <div className={`h-40 bg-gradient-to-br ${gradients[i]} flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500`}>
                {emojis[i]}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-black text-text">{project.name}</h3>
                  <span className="px-2 py-0.5 rounded bg-primary/20 text-[10px] font-black uppercase text-primary-light">
                    {project.week}
                  </span>
                </div>
                <p className="text-sm text-text-muted mb-6 leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex items-center pt-4 border-t border-white/5">
                  <div className="w-8 h-8 rounded-full bg-gradient-purple flex items-center justify-center text-[10px] font-bold text-white mr-3 rtl:ml-3 rtl:mr-0">
                    {project.student.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-text">{project.student}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
