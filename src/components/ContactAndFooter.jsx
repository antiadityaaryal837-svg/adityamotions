import React, { useState, useEffect } from 'react';
import { CheckCircle2, ArrowRight, X, Star } from 'lucide-react';

function SparkleStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M12 1.5 L14.4 9.6 L22.5 12 L14.4 14.4 L12 22.5 L9.6 14.4 L1.5 12 L9.6 9.6 Z"
        fill="url(#sparkleGrad)"
      />
      <defs>
        <linearGradient id="sparkleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#A1A1AA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ContactAndFooter({ selectedPlan }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState(null);

  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({
        ...prev,
        message:
          prev.message ||
          `Hi adityamotions team, I'm interested in the ${selectedPlan} plan to scale our short-form content.`,
      }));
    }
  }, [selectedPlan]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="bg-white py-28 sm:py-36 px-6 sm:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-block text-[13px] font-semibold text-[#767676] mb-3">
                Contact
              </span>
              <h2 className="font-display font-bold text-[36px] sm:text-[50px] leading-[1.08] text-black">
                Get your content with{' '}
                <span className="text-[#005EFF]">strategy</span>
              </h2>
            </div>

            <div className="sm:text-right text-[14px] text-[#767676] leading-[1.6]">
              <div className="flex sm:justify-end items-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                  />
                ))}
              </div>
              <p className="font-medium text-black">
                4.8/5 rating base on 400+ reviews
              </p>
            </div>
          </div>

          <div className="bg-[#121214] rounded-3xl p-8 sm:p-12 text-white shadow-[0_28px_70px_rgba(0,0,0,0.18)]">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#60BF08]/20 text-[#60BF08] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-[24px]">
                  Strategy Request Received
                </h3>
                <p className="text-[15px] text-[#A1A1AA] max-w-md mx-auto leading-[1.6]">
                  Thanks {formData.name}! Our team will reply to{' '}
                  <span className="text-white font-medium">{formData.email}</span>{' '}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', message: '' });
                  }}
                  className="mt-4 text-[14px] font-semibold text-[#36A8FF] hover:underline cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-medium text-[#A1A1AA] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="w-full bg-[#1C1C20] border border-[#27272A] focus:border-[#005EFF] rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-[#52525B] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-medium text-[#A1A1AA] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="you@brand.com"
                    className="w-full bg-[#1C1C20] border border-[#27272A] focus:border-[#005EFF] rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-[#52525B] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[13px] font-medium text-[#A1A1AA] mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#1C1C20] border border-[#27272A] focus:border-[#005EFF] rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-[#52525B] outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#A1A1AA] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your footage volume and growth goals..."
                    className="w-full bg-[#1C1C20] border border-[#27272A] focus:border-[#005EFF] rounded-xl px-4 py-3.5 text-[15px] text-white placeholder-[#52525B] outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-white hover:bg-[#F3F4F6] text-black font-semibold text-[15px] py-4 rounded-xl transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-light-beams py-32 sm:py-40 px-6 sm:px-10 border-t border-[#ECEEF2]">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            Ready to scale your brand
            <br />
            reach?
          </h2>
          <p className="mt-5 text-[16px] sm:text-[18px] text-[#767676] max-w-lg mx-auto leading-[1.6]">
            Let’s build a system that consistently drives views, engagement, and
            results.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://calendar.app.google/LNk2WtSjjwQDDLYD9"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 bg-black hover:bg-[#1F1F23] text-white text-[15px] font-semibold px-8 py-4 rounded-full shadow-lg transition-colors"
            >
              Book a Call
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Exact 4-Column Footer */}
      <footer className="bg-white border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20 grid grid-cols-2 md:grid-cols-4 gap-10 sm:gap-12">
          <div>
            <h4 className="font-display font-bold text-[15px] text-black mb-4">
              Company
            </h4>
            <ul className="space-y-3 text-[14px] text-[#767676]">
              <li>
                <a href="#top" className="hover:text-black transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-black transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-black transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-black transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-[15px] text-black mb-4">
              Legal
            </h4>
            <ul className="space-y-3 text-[14px] text-[#767676]">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('Privacy Policy')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('Terms & Condition')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  Terms &amp; Condition
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('Refund Policy')}
                  className="hover:text-black transition-colors cursor-pointer"
                >
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-[15px] text-black mb-4">
              Address
            </h4>
            <ul className="space-y-3 text-[14px] text-[#767676]">
              <li>Banglore, India</li>
              <li>
                <a
                  href="mailto:adityaaryal837@gmail.com"
                  className="hover:text-black transition-colors"
                >
                  adityaaryal837@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/aditya.motions/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-black transition-colors"
                >
                  @aditya.motions
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-display font-bold text-[15px] text-black mb-2.5">
              Newsletter
            </h4>
            <p className="text-[14px] text-[#767676] mb-4">
              Get the latest updates in your inbox
            </p>
            {subscribed ? (
              <p className="text-[14px] font-semibold text-[#60BF08]">
                Subscribed! Check your inbox.
              </p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-[#F3F4F6] border border-[#E5E7EB] focus:border-[#005EFF] rounded-full px-4 py-3 text-[14px] text-black placeholder-[#9CA3AF] outline-none"
                />
                <button
                  type="submit"
                  className="w-full bg-black hover:bg-[#1F1F23] text-white text-[14px] font-semibold py-3 rounded-full transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Exact Bottom Bar matching reference image: Charcoal gradient + soft edge fade + metallic text + 4-point sparkle stars moving RIGHT slowly */}
        <div className="bg-gradient-to-b from-[#1C1C1C] to-[#141414] py-8 sm:py-10 overflow-hidden border-t border-[#262626]">
          <div className="marquee-edge-fade w-full overflow-hidden">
            <div className="animate-marquee-right flex items-center gap-8 sm:gap-10 whitespace-nowrap font-display font-semibold text-[38px] sm:text-[52px] tracking-tight">
              {Array.from({ length: 10 }).map((_, idx) => (
                <span key={idx} className="flex items-center gap-8 sm:gap-10">
                  <span className="bg-gradient-to-b from-white via-[#E5E7EB] to-[#A1A1AA] bg-clip-text text-transparent">
                    Creative
                  </span>
                  <SparkleStar />
                  <span className="bg-gradient-to-b from-white via-[#E5E7EB] to-[#A1A1AA] bg-clip-text text-transparent">
                    Agency
                  </span>
                  <SparkleStar />
                  <span className="bg-gradient-to-b from-white via-[#E5E7EB] to-[#A1A1AA] bg-clip-text text-transparent">
                    adityamotions
                  </span>
                  <SparkleStar />
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F3F4F6] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display font-bold text-[20px] text-black">
              {legalModal}
            </h3>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#767676]">
              adityamotions Creative Agency keeps all client raw footage, project files,
              and contact details strictly confidential. Reach out anytime at
              adityaaryal837@gmail.com.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
