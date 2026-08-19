import React from 'react';
import { INSTAGRAM_POSTS, BRAND_INFO } from '../data/fashionData';
import { Instagram, Heart, ExternalLink } from 'lucide-react';

export const InstagramFeed: React.FC = () => {
  return (
    <section id="social-proof-section" className="py-16 bg-[#FAF8F5] border-t border-[#EBE4D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-widest text-[#8C6D37] font-semibold flex items-center justify-center sm:justify-start gap-1.5">
              <Instagram className="w-3.5 h-3.5" />
              <span>Behind the Atelier Seams</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1815]">
              Follow {BRAND_INFO.instagramHandle}
            </h2>
          </div>

          <a
            id="instagram-profile-link"
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1A1815] text-xs font-medium text-[#1A1815] hover:bg-[#1A1815] hover:text-white transition-colors"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Follow on Instagram</span>
            <ExternalLink className="w-3 h-3 text-[#C9A96E]" />
          </a>
        </div>

        {/* 4 Instagram Visual Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              id={`ig-post-${post.id}`}
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#F2ECE2] border border-[#E3DAC9] shadow-sm block"
            >
              <img
                src={post.image}
                alt="Mona Fashion Instagram Look"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 text-white">
                <div className="flex justify-end">
                  <Instagram className="w-4 h-4 text-[#C9A96E]" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] line-clamp-2 text-white/90 leading-tight">
                    {post.caption}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] text-[#C9A96E] font-medium pt-1">
                    <Heart className="w-3 h-3 fill-current" />
                    <span>{post.likes}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
