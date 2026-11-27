import React, { useState } from 'react';
import { Play, Quote, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Proof() {
  const [playVideoModal, setPlayVideoModal] = useState(false);

  return (
    <section id="proof" className="bg-[#F3F4F6] py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-white border border-[#E5E7EB] mb-5">
            Testimonial
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            Proof that our method
            <br />
            works perfectly
          </h2>
        </div>

        {/* Featured Video Testimonial + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 mb-8">
          <button
            type="button"
            onClick={() => setPlayVideoModal(true)}
            className="lg:col-span-5 group relative rounded-3xl overflow-hidden bg-black aspect-video lg:aspect-auto min-h-[280px] shadow-[0_12px_36px_rgba(0,0,0,0.12)] cursor-pointer text-left"
          >
            <img
              src="/woblo-assets/sddefault.webp"
              alt="Client video testimonial"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
              <span className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 fill-black ml-0.5" />
              </span>
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
              <span className="bg-black/75 backdrop-blur-xs text-[12.5px] font-semibold px-3.5 py-1.5 rounded-full">
                Watch Client Case Study
              </span>
            </div>
          </button>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
            {TESTIMONIALS.slice(0, 4).map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-[#E5E7EB]/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-5 h-5 text-[#005EFF] mb-4" />
                  <p className="text-[15.5px] leading-[1.65] text-[#1F2937] font-medium">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#F3F4F6] flex items-center gap-3.5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#E5E7EB]"
                  />
                  <div>
                    <p className="text-[14.5px] font-bold text-black">{t.name}</p>
                    <p className="text-[12.5px] text-[#767676]">{t.followers}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Featured Quote Banner */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E5E7EB]/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Quote className="w-6 h-6 text-[#005EFF] shrink-0 mt-1" />
            <p className="text-[16px] sm:text-[18px] leading-[1.6] font-medium text-black">
              “{TESTIMONIALS[4].quote}”
            </p>
          </div>
          <div className="flex items-center gap-3.5 shrink-0">
            <img
              src={TESTIMONIALS[4].avatar}
              alt={TESTIMONIALS[4].name}
              className="w-11 h-11 rounded-full object-cover border border-[#E5E7EB]"
            />
            <div>
              <p className="text-[15px] font-bold text-black">
                {TESTIMONIALS[4].name}
              </p>
              <p className="text-[13px] text-[#767676]">
                {TESTIMONIALS[4].followers}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Testimonial Modal */}
      {playVideoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPlayVideoModal(false)}
        >
          <div
            className="bg-black rounded-3xl max-w-4xl w-full aspect-video relative overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPlayVideoModal(false)}
              aria-label="Close video testimonial"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src="https://www.youtube.com/embed/cfbt5kzSlek?autoplay=1&rel=0&modestbranding=1"
              title="adityamotions Client Testimonial"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}
