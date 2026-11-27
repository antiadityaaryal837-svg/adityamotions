import React from 'react';
import { Check, Star } from 'lucide-react';
import { PRICING_PLANS } from '../data/siteData';

export default function Pricing({ onSelectPlan }) {
  return (
    <section id="pricing" className="bg-white py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-[#F9FAFB] border border-[#E5E7EB] mb-5">
            Pricing
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            Simple pricing and
            <br />
            built to scale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isFeatured = plan.featured;
            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-9 sm:p-11 flex flex-col justify-between transition-transform duration-200 ${
                  isFeatured
                    ? 'bg-gradient-to-b from-[#005EFF] to-[#0000EE] text-white shadow-[0_24px_55px_rgba(0,94,255,0.28)]'
                    : 'bg-white text-black border border-[#E5E7EB] shadow-[0_6px_26px_rgba(0,0,0,0.04)]'
                }`}
              >
                {isFeatured && (
                  <span
                    title="Most Popular"
                    className="absolute top-6 right-6 w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center shadow"
                  >
                    <Star className="w-4 h-4 fill-white" />
                  </span>
                )}

                <div>
                  <h3 className="font-display font-bold text-[22px]">
                    {plan.name}
                  </h3>
                  <p
                    className={`text-[14.5px] leading-[1.6] mt-2 pr-8 ${
                      isFeatured ? 'text-white/85' : 'text-[#767676]'
                    }`}
                  >
                    {plan.subtitle}
                  </p>

                  <div className="mt-7 flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-[44px] tracking-tight">
                      ${plan.price}
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        isFeatured ? 'text-white/80' : 'text-[#767676]'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <div
                    className={`my-7 h-px ${
                      isFeatured ? 'bg-white/20' : 'bg-[#E5E7EB]'
                    }`}
                  />

                  <ul className="space-y-4">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3.5">
                        <span
                          className={`w-5.5 h-5.5 rounded-full flex items-center justify-center shrink-0 ${
                            isFeatured
                              ? 'bg-white/20 text-white'
                              : 'bg-black text-white'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span
                          className={`text-[15px] font-medium ${
                            isFeatured ? 'text-white/95' : 'text-[#374151]'
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan?.(plan.name)}
                  className={`mt-9 w-full py-4 px-6 rounded-full text-[15px] font-semibold transition-all cursor-pointer ${
                    isFeatured
                      ? 'bg-white text-black hover:bg-[#F3F4F6] shadow-md'
                      : 'bg-white text-black border border-[#E5E7EB] hover:bg-black hover:text-white hover:border-black'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
