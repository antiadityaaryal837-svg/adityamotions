import React, { useState } from 'react';
import { X, ArrowUpRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';

export default function Insights() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <section id="insights" className="bg-[#F3F4F6] py-28 sm:py-36 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-medium text-[#767676] bg-white border border-[#E5E7EB] mb-5">
            Blog
          </span>
          <h2 className="font-display font-bold text-[36px] sm:text-[52px] leading-[1.08] text-black">
            Insights that drive proper growth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              onClick={() => setActiveArticle(post)}
              className="group bg-white rounded-3xl overflow-hidden border border-[#E5E7EB]/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_38px_rgba(0,0,0,0.09)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5E7EB]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-6.5 h-6.5 rounded-full object-cover border border-[#E5E7EB]"
                    />
                    <span className="text-[13.5px] font-medium text-[#374151]">
                      {post.author}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[20px] sm:text-[22px] text-black group-hover:text-[#005EFF] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#767676] mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <span className="text-[12px] font-medium text-[#4B5563] bg-[#F3F4F6] border border-[#E5E7EB] px-3.5 py-1 rounded-full">
                    {post.tag}
                  </span>
                  <span className="text-[12px] font-medium text-[#4B5563] bg-[#F3F4F6] border border-[#E5E7EB] px-3.5 py-1 rounded-full">
                    {post.readTime}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setActiveArticle(BLOG_POSTS[0])}
            className="inline-flex items-center gap-2 bg-black hover:bg-[#1F1F23] text-white text-[14px] font-semibold px-8 py-3.5 rounded-full shadow-md transition-colors cursor-pointer"
          >
            View All Blogs
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-8 sm:p-10 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-[13px] text-[#767676] mb-4">
              <span className="font-semibold text-[#005EFF]">
                {activeArticle.author}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {activeArticle.readTime}
              </span>
            </div>

            <h3 className="font-display font-bold text-[26px] text-black pr-8">
              {activeArticle.title}
            </h3>

            <div className="mt-5 space-y-4 text-[15.5px] leading-[1.7] text-[#374151]">
              {activeArticle.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#E5E7EB] flex items-center justify-between">
              <div className="flex gap-2">
                <span className="text-[12px] font-medium text-[#4B5563] bg-[#F3F4F6] px-3 py-1 rounded-full">
                  {activeArticle.tag}
                </span>
                <span className="text-[12px] font-medium text-[#4B5563] bg-[#F3F4F6] px-3 py-1 rounded-full">
                  {activeArticle.readTime}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="text-[13.5px] font-semibold text-black hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
