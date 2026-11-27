import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { PORTFOLIO_REELS } from '../data/siteData';

export default function Portfolio({ onSelectReel }) {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? PORTFOLIO_REELS : PORTFOLIO_REELS.slice(0, 6);

  return (
    <section id="portfolio" className="bg-[#F3F4F6] py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Exact Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-white border border-[#E5E7EB] shadow-2xs mb-5">
            Featured Project
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            Contents that bring actual
            <br />
            result in your <span className="text-[#005EFF]">business</span>
          </h2>
        </div>

        {/* 3x2 Vertical Reel Grid with REAL MP4 Videos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9">
          {displayed.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => onSelectReel?.(reel)}
              className="group relative aspect-[9/14] rounded-3xl overflow-hidden bg-white shadow-[0_8px_30px_rgba(0,0,0,0.07)] hover:shadow-[0_22px_48px_rgba(0,0,0,0.16)] hover:-translate-y-1.5 transition-all duration-300 text-left cursor-pointer"
            >
              <video
                src={reel.video}
                poster={reel.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

              {/* Center Play Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/15">
                <span className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
                  <Play className="w-6 h-6 fill-black ml-0.5" />
                </span>
              </div>

              {/* Bottom-left white pill badge with red icon */}
              <div className="absolute bottom-5 left-5 z-20 inline-flex items-center gap-2 bg-white/95 backdrop-blur rounded-full pl-2.5 pr-3.5 py-1.5 shadow-md border border-black/5">
                <span className="w-5 h-5 rounded-full bg-[#FF2121] flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                </span>
                <span className="font-inter-display text-[13px] font-semibold text-black">
                  {reel.badge}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Exact Load More CTA */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center justify-center bg-black hover:bg-[#1F1F23] text-white text-[14px] font-semibold px-8 py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
          >
            {showAll ? 'Show less' : 'Load more'}
          </button>
        </div>
      </div>
    </section>
  );
}
