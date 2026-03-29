import React from 'react';
import { motion } from 'motion/react';
import { useLang } from '../context/LanguageContext';
import { MessageCircle, Calendar } from 'lucide-react';

export default function CTABanner() {
  const { t } = useLang();

  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden bg-gradient-purple p-10 sm:p-20 text-center"
      >
        {/* Dot Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        
        <div className="relative z-10">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            {t.cta.headline}
          </h2>
          <p className="text-white/80 text-lg sm:text-xl mb-12 max-w-3xl mx-auto font-medium">
            {t.cta.sub}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 rtl:space-x-reverse">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto bg-white text-primary px-10 py-4 rounded-full text-lg font-black shadow-2xl flex items-center justify-center"
            >
              <Calendar className="mr-2 rtl:ml-2 rtl:mr-0" size={20} />
              {t.cta.btn1}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://wa.me/971500000000', '_blank')}
              className="w-full sm:w-auto bg-accent-green text-white px-10 py-4 rounded-full text-lg font-black shadow-2xl flex items-center justify-center"
            >
              <MessageCircle className="mr-2 rtl:ml-2 rtl:mr-0" size={20} />
              {t.cta.btn2}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
