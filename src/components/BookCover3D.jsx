import React from 'react';

/**
 * Studio-lit realistic standing book presentation displaying the ORIGINAL book cover image
 * front-and-center with crisp paper page-block thickness, gentle left spine crease & soft drop shadow.
 */
export default function BookCover3D({ product, lang = 'bn', size = 'card' }) {
  const meta = product.bookMeta;
  if (!meta) return null;

  const isLarge = size === 'modal';
  const title = product.name[lang] || product.name.bn;

  return (
    <div className="relative w-full h-full overflow-hidden flex items-center justify-center select-none bg-gradient-to-b from-[#FFF6F1] via-[#FDF3ED] to-[#F7E8DF]">
      {/* Subtle ambient cover-matched glow behind the standing book */}
      <img
        src={product.image}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-20 pointer-events-none"
      />

      {/* Realistic 3D Standing Original Book Cover */}
      <div
        className={`relative aspect-[260/372] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.04] ${
          isLarge ? 'h-[88%] max-h-[320px]' : 'h-[84%] sm:h-[86%] max-h-[255px]'
        }`}
        style={{
          filter: 'drop-shadow(10px 16px 18px rgba(15, 23, 42, 0.28))',
        }}
      >
        {/* Cream Paper Page Thickness Block (Right & Bottom 3D Edge) */}
        <div
          className="absolute inset-y-[3px] -right-[6px] w-[7px] rounded-r-[3px] border-y border-r border-stone-300/90"
          style={{
            background:
              'repeating-linear-gradient(90deg, #FAF6EE 0px, #FAF6EE 1px, #E4DACB 1.5px, #FAF6EE 2.5px)',
          }}
        />
        <div
          className="absolute inset-x-[3px] -bottom-[4px] h-[5px] rounded-b-[3px] border-x border-b border-stone-300/80"
          style={{
            background: 'linear-gradient(180deg, #EFE8DA 0%, #D9CFC0 100%)',
          }}
        />

        {/* Original Printed Front Book Cover */}
        <div className="relative w-full h-full rounded-r-[6px] rounded-l-[2px] overflow-hidden bg-white ring-1 ring-black/10">
          <img
            src={product.image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />

          {/* Subtle Left Spine Hinge Crease (never obscures cover artwork) */}
          <div
            className="absolute inset-y-0 left-0 w-3 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.28) 0%, rgba(255,255,255,0.22) 38%, rgba(0,0,0,0.12) 65%, transparent 100%)',
            }}
          />

          {/* Subtle Gloss Paper Highlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, transparent 42%, rgba(0,0,0,0.04) 100%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
