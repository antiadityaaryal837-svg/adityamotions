import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#proof' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Blog', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookCall }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-5 sm:top-7 left-0 right-0 z-50 px-4 sm:px-8 pointer-events-none">
      <div className="max-w-6xl mx-auto relative pointer-events-auto" ref={menuRef}>
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-6 bg-white/95 backdrop-blur-md border border-[#E5E7EB] rounded-full pl-6 pr-3 py-3 sm:pl-8 sm:pr-4 sm:py-3.5 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
        >
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none shrink-0"
          >
            <img
              src="/images/adityamotions-logo.jpg"
              alt="adityamotions logo"
              className="w-9 h-9 rounded-full object-cover border border-[#E5E7EB] shadow-xs group-hover:scale-105 transition-transform"
            />
            <span className="font-display font-bold text-[19px] tracking-tight text-black">
              adityamotions
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.slice(0, 6).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14.5px] font-medium text-[#52525B] hover:text-black transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookCall?.()}
              className="hidden sm:inline-flex items-center gap-2 bg-[#F4F4F5] hover:bg-black text-black hover:text-white text-[14px] font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Work with us
            </button>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-label="Toggle navigation menu"
              className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-[#1F1F23] transition-colors cursor-pointer"
            >
              {open ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div className="mt-3 bg-white border border-[#E5E7EB] rounded-3xl p-6 shadow-[0_24px_55px_rgba(0,0,0,0.14)]">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-2xl text-[15px] font-medium text-[#374151] hover:text-black hover:bg-[#F3F4F6] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[#F3F4F6] flex flex-wrap items-center justify-between gap-3 px-2">
              <span className="text-[14px] text-[#767676]">
                Done-for-you short-form video system
              </span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onBookCall?.();
                }}
                className="inline-flex items-center gap-2 bg-[#005EFF] hover:bg-[#0000EE] text-white text-[14px] font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
              >
                Book a Call
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
