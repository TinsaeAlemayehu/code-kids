import React from 'react';
import { useLang } from '../context/LanguageContext';

export default function TrustBar() {
  const { t } = useLang();

  const items = [
    t.trust.item1,
    t.trust.item2,
    t.trust.item3,
    t.trust.item4,
    t.trust.item5,
    t.trust.item6,
  ];

  return (
    <div className="bg-dark-2 py-8 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {items.map((item, i) => (
            <div 
              key={i} 
              className="flex items-center text-sm sm:text-base font-bold text-text-muted whitespace-nowrap"
            >
              <span className="mr-3 rtl:ml-3 rtl:mr-0">{item}</span>
              {i !== items.length - 1 && (
                <div className="hidden lg:block h-4 w-[1px] bg-white/10 ml-12 rtl:mr-12 rtl:ml-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
