import React from 'react';
import { useLang } from '../context/LanguageContext';
import { Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const { t } = useLang();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-2 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Col 1: Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <span className="text-3xl mr-2">🚀</span>
              <span className="text-2xl font-black tracking-tighter text-gradient">
                {t.nav.logo}
              </span>
            </div>
            <p className="text-text-muted text-lg max-w-md leading-relaxed mb-8">
              {t.footer.desc}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              {[
                { icon: <Instagram size={20} />, href: "#" },
                { icon: <MessageCircle size={20} />, href: "#" },
                { icon: <Mail size={20} />, href: "#" },
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-text-muted hover:text-primary-light hover:border-primary-light transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Programs */}
          <div>
            <h4 className="text-text font-black uppercase tracking-widest text-sm mb-8">{t.nav.programs}</h4>
            <ul className="space-y-4">
              {t.programs.items.map((item, i) => (
                <li key={i}>
                  <button 
                    onClick={() => scrollToSection('#programs')}
                    className="text-text-muted hover:text-primary-light transition-colors font-medium"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="text-text font-black uppercase tracking-widest text-sm mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: t.nav.howItWorks, href: "#how-it-works" },
                { name: t.nav.about, href: "#about" },
                { name: t.nav.faq, href: "#faq" },
                { name: "Contact Us", href: "#contact" },
              ].map((link, i) => (
                <li key={i}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-muted hover:text-primary-light transition-colors font-medium"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              <li className="flex items-center text-text-muted font-medium pt-4">
                <MapPin size={16} className="mr-2 rtl:ml-2 rtl:mr-0 text-primary-light" />
                Serving All UAE
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-center md:text-left rtl:md:text-right">
          <p className="text-text-muted text-sm font-bold mb-4 md:mb-0">
            {t.footer.copyright}
          </p>
          <div className="flex space-x-6 rtl:space-x-reverse text-xs font-black uppercase tracking-widest text-text-muted">
            <a href="#" className="hover:text-text transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-text transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
