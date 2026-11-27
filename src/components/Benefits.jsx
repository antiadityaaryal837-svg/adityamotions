import React from 'react';
import { Sparkles, Film, Compass, Megaphone, SlidersHorizontal } from 'lucide-react';
import { SERVICES } from '../data/siteData';

const ICONS = {
  hook: Sparkles,
  film: Film,
  compass: Compass,
  megaphone: Megaphone,
  sliders: SlidersHorizontal,
};

export default function Benefits() {
  const topRow = SERVICES.slice(0, 2);
  const bottomRow = SERVICES.slice(2);

  return (
    <section id="services" className="bg-[#F3F4F6] py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-white border border-[#E5E7EB] mb-5">
            Services
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            What you will gain
            <br />
            from our agency
          </h2>
        </div>

        {/* Row 1: Wide Card (7 cols) + Narrow Card (5 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8 mb-7 sm:mb-8">
          {topRow.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.id}
                className={`${
                  idx === 0 ? 'md:col-span-7' : 'md:col-span-5'
                } bg-white rounded-3xl p-9 sm:p-11 border border-[#E5E7EB]/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[260px]`}
              >
                <div className="flex items-start justify-between gap-4 mb-10">
                  <span className="w-14 h-14 rounded-full border border-[#E5E7EB] bg-[#FAFAFB] flex items-center justify-center text-black shrink-0">
                    <Icon className="w-6 h-6" />
                  </span>

                  {item.hasWidget && (
                    <div className="flex flex-col items-end gap-2.5">
                      <span className="inline-flex items-center gap-2 bg-black text-white text-[12px] font-semibold px-3.5 py-1.5 rounded-full">
                        <span className="w-2 h-2 rounded-full bg-[#60BF08]" />
                        Core System
                      </span>
                      <span className="text-[12px] font-semibold text-[#767676] bg-[#F3F4F6] border border-[#E5E7EB] px-3 py-1 rounded-full">
                        3.2x Engagement Increase
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-display font-bold text-[20px] text-black">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-[#767676] mt-2.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Row 2: 3 Equal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
          {bottomRow.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-9 sm:p-11 border border-[#E5E7EB]/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[260px]"
              >
                <span className="w-14 h-14 rounded-full border border-[#E5E7EB] bg-[#FAFAFB] flex items-center justify-center text-black mb-10">
                  <Icon className="w-6 h-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-[20px] text-black">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-[#767676] mt-2.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
