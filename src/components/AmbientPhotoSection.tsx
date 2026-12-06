import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Fase5ImageSpec } from '../data/fase5Images';
import { fadeUp, viewportConfig } from '../utils/animations';

interface AmbientPhotoSectionProps {
  image: Fase5ImageSpec;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  ctaLabel?: string;
  ctaTo?: string;
  bgTone?: 'primary' | 'secondary';
  align?: 'left' | 'right';
  objectPosition?: string;
}

/**
 * Banda editorial con fotografía integrada ambientalmente mediante fundidos y degradados suaves.
 * Nunca presenta la imagen como ventana o caja independiente.
 */
export default function AmbientPhotoSection({
  image,
  eyebrow,
  title,
  paragraphs,
  ctaLabel,
  ctaTo,
  bgTone = 'secondary',
  align = 'left',
  objectPosition = 'object-center',
}: AmbientPhotoSectionProps) {
  const bgClass = bgTone === 'primary' ? 'bg-[#141915]' : 'bg-[#181E19]';
  const fromTone = bgTone === 'primary' ? 'from-[#141915]' : 'from-[#181E19]';
  const viaTone = bgTone === 'primary' ? 'via-[#141915]/92' : 'via-[#181E19]/92';
  const softTone = bgTone === 'primary' ? 'to-[#141915]/30' : 'to-[#181E19]/30';
  const verticalVia = bgTone === 'primary' ? 'via-[#141915]/88' : 'via-[#181E19]/88';
  const topVia = bgTone === 'primary' ? 'to-[#141915]/70' : 'to-[#181E19]/70';

  const horizontalGradient =
    align === 'left'
      ? `bg-gradient-to-r ${fromTone} ${viaTone} via-55% ${softTone}`
      : `bg-gradient-to-l ${fromTone} ${viaTone} via-55% ${softTone}`;

  return (
    <section
      className={`relative py-20 sm:py-24 lg:py-28 overflow-hidden ${bgClass} border-b border-white/10`}
    >
      {/* Capa fotográfica ambiental con fundido orgánico */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={image.og}
          srcSet={image.srcSet}
          sizes="100vw"
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${objectPosition} opacity-45 blur-[1px] scale-[1.02] filter contrast-[1.03]`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${fromTone} ${verticalVia} ${topVia} lg:hidden`}
        />
        <div className={`hidden lg:block absolute inset-0 ${horizontalGradient}`} />
        <div className={`absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${fromTone}/85 to-transparent`} />
        <div className={`absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t ${fromTone} to-transparent`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className={`max-w-2xl ${align === 'right' ? 'lg:ml-auto' : ''}`}
        >
          <p className="text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-3">
            {eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] leading-tight mb-5">
            {title}
          </h2>
          <div className="space-y-4 text-base sm:text-lg text-[#EAE4D7] font-light leading-relaxed">
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          {ctaLabel && ctaTo && (
            <div className="mt-8">
              <Link
                to={ctaTo}
                className="inline-flex items-center gap-3 bg-[#1B231C]/90 backdrop-blur-sm text-[#F6F2EA] border border-[#6F7C63]/50 px-7 py-3.5 rounded-full text-xs sm:text-sm font-medium tracking-widest uppercase hover:bg-[#6F7C63] transition-all"
              >
                {ctaLabel}
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
