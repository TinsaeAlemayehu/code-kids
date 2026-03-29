import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const { t, isAr } = useLang();

  return (
    <section className="py-24 bg-dark relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Instructor Card */}
          <motion.div
            initial={{ opacity: 0, x: isAr ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-purple opacity-20 blur-3xl rounded-full" />
            <div className="glass p-8 sm:p-12 rounded-[3rem] relative z-10">
              <div className="flex flex-col sm:flex-row items-center sm:items-start mb-8">
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary-light to-accent p-1 mb-6 sm:mb-0 sm:mr-8 rtl:ml-8 rtl:mr-0 shrink-0">
                  <div className="w-full h-full rounded-[1.4rem] bg-dark flex items-center justify-center text-5xl">
                    👨‍🏫
                  </div>
                </div>
                <div className="text-center sm:text-left rtl:text-right">
                  <h3 className="text-3xl font-black text-text mb-2">Eng. Ahmed Al-Mansoori</h3>
                  <p className="text-primary-light font-bold mb-4">Lead Instructor & Founder</p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                    {["Ex-Google", "MIT Certified", "10+ Yrs Exp"].map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-wider text-text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-text-muted leading-relaxed italic text-lg border-l-4 border-primary-light pl-6 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-6">
                "Our goal isn't just to teach kids how to code, but to teach them how to think. In the age of AI, critical thinking is the ultimate skill."
              </p>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: isAr ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-light font-black uppercase tracking-[0.2em] text-sm">
              {t.about.label}
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-text mt-4 mb-8 leading-tight">
              {t.about.title}
            </h2>
            <p className="text-text-muted text-lg mb-6 leading-relaxed">
              {t.about.p1}
            </p>
            <p className="text-text-muted text-lg mb-10 leading-relaxed">
              {t.about.p2}
            </p>

            <div className="space-y-6">
              {t.about.values.map((value, i) => (
                <div key={i} className="flex items-start">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl mr-4 rtl:ml-4 rtl:mr-0 shrink-0">
                    {value.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-text mb-1">{value.title}</h4>
                    <p className="text-text-muted">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
