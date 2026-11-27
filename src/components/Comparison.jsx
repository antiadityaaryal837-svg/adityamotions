import React from 'react';
import { X, Check } from 'lucide-react';
import { COMPARISON_DATA } from '../data/siteData';

export default function Comparison() {
  return (
    <section id="comparison" className="bg-white py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-[#F9FAFB] border border-[#E5E7EB] mb-5">
            Why adityamotions ?
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            There is a better way
            <br />
            to do content
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
          {COMPARISON_DATA.map((col) => {
            const isPositive = col.theme === 'positive';
            return (
              <div key={col.id} className="flex flex-col gap-4">
                <div
                  className={`rounded-2xl py-5 px-6 text-center border text-[16px] font-semibold ${
                    isPositive
                      ? 'bg-[#EFFFE8] border-[#C9F5B8] text-black'
                      : 'bg-[#FFF7F7] border-[#FDE2E2] text-black'
                  }`}
                >
                  {col.title}
                </div>

                <div
                  className={`flex-1 rounded-3xl p-8 sm:p-10 border space-y-5 ${
                    isPositive
                      ? 'bg-[#EFFFE8] border-[#C9F5B8]'
                      : 'bg-[#FFF7F7] border-[#FDE2E2]'
                  }`}
                >
                  {col.items.map((item) => (
                    <div key={item} className="flex items-center gap-4">
                      {isPositive ? (
                        <span className="w-7 h-7 rounded-full bg-[#60BF08] text-white flex items-center justify-center shrink-0">
                          <Check className="w-4 h-4 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="w-7 h-7 rounded-full bg-black/10 text-[#767676] flex items-center justify-center shrink-0">
                          <X className="w-4 h-4 stroke-[2.5]" />
                        </span>
                      )}
                      <span
                        className={`text-[15.5px] font-medium ${
                          isPositive ? 'text-black' : 'text-[#4B5563]'
                        }`}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
