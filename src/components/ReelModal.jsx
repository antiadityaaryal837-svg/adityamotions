import React from 'react';
import { X, Eye, TrendingUp, CheckCircle2 } from 'lucide-react';

export default function ReelModal({ reel, onClose, onBookCall }) {
  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 sm:grid-cols-12 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reel preview"
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Real MP4 Video Player */}
        <div className="sm:col-span-5 bg-black relative aspect-[9/14] sm:aspect-auto sm:min-h-[500px] flex items-center justify-center overflow-hidden">
          <video
            key={reel.video}
            src={reel.video}
            poster={reel.poster}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Case Study Breakdown */}
        <div className="sm:col-span-7 p-8 sm:p-9 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#767676] mb-2.5">
              <span className="text-[#005EFF]">{reel.client}</span>
              <span>•</span>
              <span>{reel.handle}</span>
            </div>

            <h3 className="font-display font-bold text-[24px] leading-tight text-black">
              {reel.title}
            </h3>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5">
                <span className="flex items-center gap-1 text-[11px] text-[#767676]">
                  <Eye className="w-3.5 h-3.5 text-[#FF2121]" />
                  Result
                </span>
                <p className="font-display font-bold text-[15px] text-black mt-1">
                  {reel.badge}
                </p>
              </div>
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5">
                <span className="flex items-center gap-1 text-[11px] text-[#767676]">
                  <TrendingUp className="w-3.5 h-3.5 text-[#005EFF]" />
                  Retention
                </span>
                <p className="font-display font-bold text-[15px] text-black mt-1">
                  {reel.retention}
                </p>
              </div>
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5">
                <span className="text-[11px] text-[#767676] block">Avg Watch</span>
                <p className="font-display font-bold text-[15px] text-black mt-1">
                  {reel.avgWatch}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-[12px] font-bold uppercase tracking-wider text-[#767676] mb-3">
                Retention Edit Breakdown
              </p>
              <ul className="space-y-3">
                {reel.breakdown.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] text-[#374151]"
                  >
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#60BF08] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onBookCall?.();
            }}
            className="mt-7 w-full bg-black hover:bg-[#1F1F23] text-white text-[14px] font-semibold py-3.5 rounded-full transition-colors cursor-pointer"
          >
            Want edits like this? Book a Call
          </button>
        </div>
      </div>
    </div>
  );
}
