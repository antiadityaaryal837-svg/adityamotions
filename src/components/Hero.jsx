import React from 'react';
import { ArrowRight, Play, Heart, TrendingUp } from 'lucide-react';
import { HERO_STATS } from '../data/siteData';

export default function Hero({ onBookCall, onOpenReel }) {
  return (
    <section
      id="top"
      className="bg-light-beams pt-40 pb-20 sm:pt-48 sm:pb-24 border-b border-[#ECEEF2]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 text-center">
        {/* Eyebrow Pill with red badge */}
        <div className="inline-flex items-center gap-2.5 bg-white border border-[#E5E7EB] rounded-full pl-2.5 pr-5 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.05)] mb-8">
          <span className="w-6.5 h-6.5 rounded-full bg-[#FF2121] flex items-center justify-center">
            <Play className="w-3 h-3 text-white fill-white ml-0.5" />
          </span>
          <span className="font-inter-display text-[14px] font-medium text-black">
            Short Content Hub
          </span>
        </div>

        <h1 className="font-display font-bold text-[42px] sm:text-[66px] md:text-[76px] leading-[1.04] tracking-[-0.035em] text-black max-w-4xl mx-auto">
          Content That Works Every Time
        </h1>

        <p className="mt-7 text-[17px] sm:text-[20px] leading-[1.6] text-[#767676] max-w-2xl mx-auto">
          The done-for-you video system for doctors, dentists and other business
          owners. Zero setup needed.
        </p>

        <div className="mt-9 flex items-center justify-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onBookCall?.();
            }}
            className="inline-flex items-center gap-3 bg-white hover:bg-black text-black hover:text-white border border-[#D1D5DB] hover:border-black rounded-full px-8 py-4 text-[15px] font-semibold shadow-[0_6px_20px_rgba(0,0,0,0.06)] transition-all duration-200"
          >
            Work with us
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3-Phone Showcase using exact Woblo frames + MP4 videos */}
        <div className="relative mt-18 sm:mt-24 max-w-[940px] mx-auto h-[410px] sm:h-[540px] flex items-end justify-center select-none">
          {/* Left Phone */}
          <button
            type="button"
            onClick={() => onOpenReel?.('turkish-teeth')}
            className="group relative -mr-8 sm:-mr-10 mb-3 w-[180px] sm:w-[255px] h-[320px] sm:h-[440px] rounded-[30px] sm:rounded-[38px] bg-[#111113] p-[7px] shadow-[0_26px_60px_rgba(0,0,0,0.2)] -rotate-[7deg] hover:-rotate-[4deg] hover:-translate-y-2 transition-all duration-300 z-10 cursor-pointer text-left"
            aria-label="Preview Dr. Mahmoud video"
          >
            <div className="relative w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden bg-black">
              <video
                src="/woblo-assets/SRf5z9YO3SXxDDUvN4nBq5EgJCg.mp4"
                poster="/woblo-assets/mnoGgY94ANHi9b0uDT9QgJ4Syp8.png"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
          </button>

          {/* Center Phone */}
          <button
            type="button"
            onClick={() => onOpenReel?.('anwar-tips')}
            className="group relative w-[215px] sm:w-[305px] h-[385px] sm:h-[520px] rounded-[34px] sm:rounded-[44px] bg-black p-[8px] shadow-[0_36px_80px_rgba(0,0,0,0.26)] hover:-translate-y-2 transition-all duration-300 z-20 cursor-pointer text-left"
            aria-label="Preview Dr. Anwar video"
          >
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 sm:w-24 h-4.5 sm:h-5 bg-black rounded-full z-30" />

            {/* Floating Pill Left: 20K+ Likes */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -left-28 top-10 bg-white border border-[#E5E7EB] rounded-full pl-2.5 pr-4 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.1)] z-30 animate-float-slow">
              <span className="w-7 h-7 rounded-full bg-[#FF2121] flex items-center justify-center">
                <Heart className="w-3.5 h-3.5 text-white fill-white" />
              </span>
              <span className="font-inter-display text-[13.5px] font-semibold text-black whitespace-nowrap">
                20K+ Likes
              </span>
            </div>

            {/* Floating Pill Right: 2.2M Reach */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -right-28 top-16 bg-white border border-[#E5E7EB] rounded-full pl-2.5 pr-4 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.1)] z-30 animate-float-slow">
              <span className="w-7 h-7 rounded-full bg-[#005EFF] flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-white" />
              </span>
              <span className="font-inter-display text-[13.5px] font-semibold text-black whitespace-nowrap">
                2.2M Reach
              </span>
            </div>

            <div className="relative w-full h-full rounded-[27px] sm:rounded-[36px] overflow-hidden bg-black">
              <video
                src="/woblo-assets/VIIVAkPTSsaukIRjYFAjOkuIs.mp4"
                poster="/woblo-assets/d6sStVRkw5csdMELJh5baOfEnk-f5e188.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-lg">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </span>
              </div>
            </div>
          </button>

          {/* Right Phone */}
          <button
            type="button"
            onClick={() => onOpenReel?.('dental-system')}
            className="group relative -ml-8 sm:-ml-10 mb-3 w-[180px] sm:w-[255px] h-[320px] sm:h-[440px] rounded-[30px] sm:rounded-[38px] bg-[#111113] p-[7px] shadow-[0_26px_60px_rgba(0,0,0,0.2)] rotate-[7deg] hover:rotate-[4deg] hover:-translate-y-2 transition-all duration-300 z-10 cursor-pointer text-left"
            aria-label="Preview dental clinic video"
          >
            <div className="relative w-full h-full rounded-[24px] sm:rounded-[32px] overflow-hidden bg-black">
              <video
                src="/woblo-assets/JgytpA2C0jyU0Jyh35hCxI4JV0.mp4"
                poster="/woblo-assets/Dh7KUCNOI9iKcg1Bz73pGN7dfHs.png"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
          </button>

          <div className="pointer-events-none absolute -bottom-1 left-0 right-0 h-24 sm:h-28 bg-gradient-to-t from-[#fafafa] via-[#fafafa]/85 to-transparent z-30" />
        </div>

        {/* Scrolling Hero Stats Strip */}
        <div className="mt-14 pt-8 border-t border-[#E5E7EB]/80 overflow-hidden">
          <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
            {[...HERO_STATS, ...HERO_STATS].map((stat, idx) => (
              <span
                key={idx}
                className="flex items-center gap-12 font-inter-display text-[14.5px] sm:text-[15.5px] font-semibold text-[#767676]"
              >
                <span>{stat}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D1D5DB]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
