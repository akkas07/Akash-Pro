import React from 'react';
import { BookOpen } from 'lucide-react';

/**
 * Photorealistic 3D Printed Hardcover Book presentation over warm real photography backdrop.
 * Gives every single one of the 50 books its own unique, authentic Bengali/English cover
 * with spine crease, cream paper page block, gold/editorial typography, author & publisher.
 */
export default function BookCover3D({ product, lang = 'bn', size = 'card' }) {
  const meta = product.bookMeta;
  if (!meta) return null;

  const pal = meta.coverPalette || {
    bg: '#064E3B',
    bg2: '#022C22',
    accent: '#F59E0B',
    text: '#FEF3C7',
  };
  const isLarge = size === 'modal';
  const title = product.name[lang] || product.name.bn;
  const author = lang === 'bn' ? meta.authorBn : meta.authorEn;
  const isIslamic = product.category === 'islamic';

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center select-none">
      {/* Real atmospheric book photography backdrop */}
      <img
        src={product.image}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-[2px] opacity-35"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,253,248,0.88) 0%, rgba(241,236,226,0.92) 100%)',
        }}
      />

      {/* Realistic 3D Standing Hardcover Book */}
      <div
        className={`relative transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] ${
          isLarge ? 'w-[225px] h-[315px]' : 'w-[58%] h-[82%] max-w-[178px] max-h-[246px]'
        }`}
        style={{
          filter: 'drop-shadow(12px 18px 22px rgba(15, 23, 42, 0.34))',
        }}
      >
        {/* Cream Paper Page Thickness Block (Right & Bottom 3D Edge) */}
        <div
          className="absolute inset-y-[3px] -right-[7px] w-[9px] rounded-r-[3px] border-y border-r border-stone-300/90"
          style={{
            background:
              'repeating-linear-gradient(90deg, #FAF6EE 0px, #FAF6EE 1px, #E7DFD1 1.5px, #FAF6EE 2.5px)',
          }}
        />
        <div
          className="absolute inset-x-[4px] -bottom-[5px] h-[6px] rounded-b-[3px] border-x border-b border-stone-300/80"
          style={{
            background: 'linear-gradient(180deg, #EFE8DA 0%, #D9CFC0 100%)',
          }}
        />

        {/* Ribbon Bookmark Peeking Below */}
        <div
          className="absolute -bottom-[13px] right-7 w-2.5 h-4 rounded-b-xs shadow-xs"
          style={{ backgroundColor: pal.accent, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)' }}
        />

        {/* Main Front Hardcover Board */}
        <div
          className="relative w-full h-full rounded-r-[7px] rounded-l-[3px] overflow-hidden flex flex-col justify-between border border-white/15"
          style={{
            background: `linear-gradient(145deg, ${pal.bg} 0%, ${pal.bg2} 100%)`,
          }}
        >
          {/* Subtle Photographic Texture Sheen */}
          <img
            src={product.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-luminosity pointer-events-none"
          />

          {/* 3D Book Spine Shadow & Hinge Groove */}
          <div
            className="absolute inset-y-0 left-0 w-4 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.42) 0%, rgba(255,255,255,0.16) 45%, rgba(0,0,0,0.22) 70%, transparent 100%)',
            }}
          />

          {/* Decorative Ornamental Inner Frame */}
          <div
            className="absolute inset-2.5 left-4 rounded-[3px] border pointer-events-none"
            style={{ borderColor: `${pal.accent}55` }}
          />

          {/* Top Publisher / Category Medallion */}
          <div className="relative z-10 pl-5 pr-3 pt-4 text-center">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase tracking-wider"
              style={{ backgroundColor: `${pal.accent}24`, color: pal.accent }}
            >
              {isIslamic ? '✦ ইসলামিক ক্লাসিক' : <BookOpen className="w-2.5 h-2.5" />}
              {!isIslamic && (lang === 'bn' ? 'অরিজিনাল সংস্করণ' : 'ORIGINAL ED.')}
            </span>
          </div>

          {/* Center Printed Book Title Typography */}
          <div className="relative z-10 pl-5 pr-3 my-auto text-center space-y-2">
            <div className="w-8 h-[1.5px] mx-auto opacity-80" style={{ backgroundColor: pal.accent }} />
            <h4
              className={`font-extrabold leading-snug line-clamp-3 drop-shadow-xs ${
                isLarge ? 'text-base' : 'text-[13px] sm:text-[14px]'
              }`}
              style={{ color: pal.text }}
            >
              {title}
            </h4>
            <div className="w-8 h-[1.5px] mx-auto opacity-80" style={{ backgroundColor: pal.accent }} />
          </div>

          {/* Bottom Author & Publisher Strip */}
          <div
            className="relative z-10 pl-5 pr-3 py-2.5 text-center border-t"
            style={{
              borderColor: `${pal.accent}35`,
              backgroundColor: 'rgba(0,0,0,0.24)',
            }}
          >
            <p
              className={`font-bold truncate ${isLarge ? 'text-xs' : 'text-[10px]'}`}
              style={{ color: pal.accent }}
            >
              {author}
            </p>
            <p className="text-[8.5px] text-white/75 truncate mt-0.5">
              {meta.publisherBn} • {meta.pages} {lang === 'bn' ? 'পৃষ্ঠা' : 'pp'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
