import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-[#F9FAFB] border border-[#E5E7EB] mb-5">
            FAQ
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            Everything you need to know
          </h2>
        </div>

        <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-3xl p-3 sm:p-5 space-y-3 shadow-[0_8px_36px_rgba(0,0,0,0.04)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-white border border-[#E5E7EB]/80 rounded-2xl overflow-hidden transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-7 py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-semibold text-[16px] sm:text-[18px] text-black">
                    {item.q}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center shrink-0 transition-transform">
                    {isOpen ? (
                      <X className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-7 pb-6 pt-0">
                    <p className="text-[15px] leading-[1.7] text-[#767676]">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
