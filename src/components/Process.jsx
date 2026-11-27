import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

function StrategyVisual() {
  return (
    <div className="w-full h-64 sm:h-72 bg-[#F3F4F6] rounded-3xl p-7 flex items-center justify-between gap-5 overflow-hidden relative">
      <div className="w-[56%] space-y-3">
        <div className="h-32 rounded-2xl overflow-hidden relative border border-white shadow-sm bg-black">
          <video
            src="/woblo-assets/piQvwHrdMyqrHAgXW8sZpK0zJSY.mp4"
            poster="/woblo-assets/Px1jKmeoYDTe4tvEM4EZ5ZAIQ-e3e33b.png"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 bg-white/95 text-black text-[10.5px] font-semibold px-2.5 py-1 rounded-full shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#60BF08]" />
            Smitha S.
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="h-12 rounded-xl overflow-hidden border border-white shadow-2xs">
            <img
              src="/woblo-assets/M0cRNZbj7xqG3ZXEXTn8joaakc.jpg"
              alt="Man smiling and giving thumbs up"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="h-12 rounded-xl overflow-hidden border border-white shadow-2xs">
            <img
              src="/woblo-assets/6Yok46DdOhLrKXqMLF1fAjJ5P4.jpg"
              alt="Creator reviewing content"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="w-[42%] flex flex-col gap-3 items-end">
        <span className="bg-white border border-[#E5E7EB] text-black text-[12px] font-medium px-3.5 py-2.5 rounded-xl shadow-2xs">
          Define brand goals
        </span>
        <span className="bg-[#005EFF] text-white text-[12px] font-semibold px-3.5 py-2.5 rounded-xl shadow-sm">
          Content direction
        </span>
        <span className="bg-[#36A8FF] text-white text-[12px] font-semibold px-3.5 py-2.5 rounded-xl shadow-sm">
          15-min call ✓
        </span>
      </div>
    </div>
  );
}

function UploadVisual() {
  return (
    <div className="w-full h-64 sm:h-72 bg-[#F3F4F6] rounded-3xl p-7 flex items-center justify-center relative overflow-hidden">
      <div className="absolute left-7 top-9 -rotate-6 bg-white border border-[#E5E7EB] rounded-xl p-1.5 shadow-md">
        <img
          src="/woblo-assets/MHxpcIKdq97BDMaVZeJfpbalrU-7db78c.jpg"
          alt="Raw clip 1"
          className="w-18 h-12 object-cover rounded-lg"
        />
      </div>
      <div className="absolute right-8 top-8 rotate-6 bg-white border border-[#E5E7EB] rounded-xl p-1.5 shadow-md">
        <img
          src="/woblo-assets/YyL0MLIdxVfYuLoW9BBu5JeXUSk-42d3b7.jpg"
          alt="Raw clip 2"
          className="w-18 h-12 object-cover rounded-lg"
        />
      </div>
      <div className="absolute right-10 bottom-6 -rotate-3 bg-white border border-[#E5E7EB] rounded-xl p-1.5 shadow-md">
        <img
          src="/woblo-assets/fSQlIDYHe9uGuTxGRhxzlLJd0-566dee.jpg"
          alt="Raw clip 3"
          className="w-18 h-12 object-cover rounded-lg"
        />
      </div>

      {/* Exact Folder PNG asset from Woblo */}
      <img
        src="/woblo-assets/jIHuPoHEMFdOZJ97A4jom83mP0.png"
        alt="Upload footage folder"
        className="relative z-10 w-32 h-32 object-contain drop-shadow-[0_18px_36px_rgba(54,168,255,0.28)]"
      />
    </div>
  );
}

function TimelineVisual() {
  return (
    <div className="w-full h-64 sm:h-72 bg-[#F3F4F6] rounded-3xl p-7 flex flex-col justify-center gap-3.5 relative overflow-hidden">
      <div className="absolute top-5 bottom-5 left-1/2 w-0.5 bg-black/30 z-10">
        <div className="w-3.5 h-3.5 -ml-[6px] rounded-full bg-black" />
      </div>

      <div className="ml-16 w-3/4 h-7 rounded-full bg-[#F9A9F0] px-4 flex items-center text-[11.5px] font-bold text-black shadow-2xs">
        Rectangle
      </div>
      <div className="w-2/3 h-7 rounded-full bg-[#36A8FF] px-4 flex items-center text-[11.5px] font-bold text-white shadow-2xs">
        B-Roll &amp; Hooks
      </div>
      {/* Exact Woblo timeline clips (Strait of Hormuz map + Person holding phone/laptop) */}
      <div className="w-full h-14 rounded-xl overflow-hidden border border-[#E5E7EB] shadow-xs grid grid-cols-2 gap-1 bg-white p-1">
        <img
          src="/woblo-assets/WPei2rOTDla7sqsksJ8VYkCA1E-e823c1.jpg"
          alt="Timeline clip 1"
          className="w-full h-full object-cover rounded-lg"
        />
        <img
          src="/woblo-assets/HA1ct11HesY5DIE48kG5SQBubs.jpg"
          alt="Timeline clip 2"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
      <div className="w-full h-7 rounded-full bg-[#EFFFE8] border border-[#60BF08]/40 px-4 flex items-center justify-between text-[11.5px] font-bold text-black">
        <span>LUT V02</span>
        <span className="text-[#60BF08]">85% Retention</span>
      </div>
    </div>
  );
}

function ScaleVisual() {
  const pills = [
    { label: '+32% Retention', active: true },
    { label: '3.2x Engagement', active: false },
    { label: '+120K Views', active: true },
    { label: '85% Avg Watch Time', active: false },
    { label: 'Pattern Detected', active: false },
    { label: 'Top 10% Performing', active: true },
    { label: 'Hook Win Rate', active: false },
  ];
  return (
    <div className="w-full h-64 sm:h-72 bg-[#F3F4F6] rounded-3xl p-7 flex flex-wrap items-center justify-center content-center gap-3">
      {pills.map((pill) => (
        <span
          key={pill.label}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12.5px] font-semibold shadow-2xs border ${
            pill.active
              ? 'bg-white border-[#005EFF]/30 text-[#005EFF]'
              : 'bg-white border-[#E5E7EB] text-black'
          }`}
        >
          {pill.active ? (
            <Sparkles className="w-3.5 h-3.5" />
          ) : (
            <CheckCircle2 className="w-3.5 h-3.5 text-[#60BF08]" />
          )}
          {pill.label}
        </span>
      ))}
    </div>
  );
}

const VISUALS = {
  strategy: StrategyVisual,
  upload: UploadVisual,
  timeline: TimelineVisual,
  scale: ScaleVisual,
};

export default function Process() {
  return (
    <section id="process" className="bg-white py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-[#F9FAFB] border border-[#E5E7EB] mb-5">
            Process
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            How content scales with{' '}
            <span className="text-[#005EFF]">adityamotions</span> ?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
          {PROCESS_STEPS.map((item) => {
            const VisualComponent = VISUALS[item.visual];
            return (
              <div key={item.title} className="flex flex-col">
                <span className="text-[13px] font-semibold text-[#767676] mb-3.5">
                  {item.tag}
                </span>
                <VisualComponent />
                <h3 className="font-display font-bold text-[21px] text-black mt-6">
                  {item.title}
                </h3>
                <p className="text-[15.5px] leading-[1.65] text-[#767676] mt-2">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
