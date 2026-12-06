import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { Head } from 'vite-react-ssg';
import JsonLd from './JsonLd';
import FAQBlock from './FAQBlock';
import { Fase5ImageSpec } from '../data/fase5Images';
import { trackWhatsAppClick, trackPhoneClick, trackCtaClick } from '../utils/telemetry';
import { FAQ } from '../types';
import { SITE_URL } from '../config/site';

export interface RelatedLinkItem {
  title: string;
  desc: string;
  link: string;
}

interface Fase5PageLayoutProps {
  slug: string;
  titleTag: string;
  metaDescription: string;
  serviceName: string;
  serviceType: string;
  breadcrumbParent?: { name: string; path: string };
  heroImage: Fase5ImageSpec;
  heroObjectPosition?: string;
  badgeText: string;
  h1: string;
  hookSubtitle: string;
  heroParagraphs: string[];
  trackingPrefix: string;
  whatsappMessage: string;
  faqs: FAQ[];
  faqTitle: string;
  relatedLinks: RelatedLinkItem[];
  closingTitle: string;
  closingText: string;
  children?: ReactNode;
}

export default function Fase5PageLayout({
  slug,
  titleTag,
  metaDescription,
  serviceName,
  serviceType,
  breadcrumbParent,
  heroImage,
  heroObjectPosition = 'object-[68%_32%]',
  badgeText,
  h1,
  hookSubtitle,
  heroParagraphs,
  trackingPrefix,
  whatsappMessage,
  faqs,
  faqTitle,
  relatedLinks,
  closingTitle,
  closingText,
  children,
}: Fase5PageLayoutProps) {
  const canonicalUrl = `${SITE_URL}/${slug}`;
  const encodedWa = encodeURIComponent(whatsappMessage);
  const waHref = `https://wa.me/5492235923790?text=${encodedWa}`;

  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
    ...(breadcrumbParent
      ? [
          {
            '@type': 'ListItem',
            position: 2,
            name: breadcrumbParent.name,
            item: `${SITE_URL}${breadcrumbParent.path}`,
          },
          { '@type': 'ListItem', position: 3, name: serviceName, item: canonicalUrl },
        ]
      : [{ '@type': 'ListItem', position: 2, name: serviceName, item: canonicalUrl }]),
  ];

  return (
    <div className="bg-[#141915] min-h-screen text-[#C8C4BA] selection:bg-[#6F7C63]/30 selection:text-[#F6F2EA]">
      <Head>
        <title>{titleTag}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={titleTag} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={heroImage.og} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={titleTag} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={heroImage.og} />
      </Head>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: serviceName,
          description: metaDescription,
          serviceType,
          provider: {
            '@type': 'Organization',
            name: 'El Faro Argentina',
            url: SITE_URL,
            telephone: '+54 223 4921953',
            founder: {
              '@type': 'Person',
              name: 'Alejandro García',
            },
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Garay 2073',
              addressLocality: 'Mar del Plata',
              addressRegion: 'Buenos Aires',
              addressCountry: 'AR',
            },
          },
          areaServed: {
            '@type': 'City',
            name: 'Mar del Plata',
          },
          url: canonicalUrl,
        }}
      />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        }}
      />

      {/* 1. HERO EDITORIAL ATMOSFÉRICO (100% visible desde SSG, sin opacity:0) */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-[#141915] border-b border-white/10 min-h-[640px] lg:min-h-[720px] flex items-center">
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <img
            src={heroImage.og}
            srcSet={heroImage.srcSet}
            sizes="100vw"
            alt=""
            width={heroImage.width}
            height={heroImage.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className={`w-full h-full object-cover ${heroObjectPosition} opacity-50 blur-[1.2px] scale-[1.03] filter contrast-[1.04]`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141915] via-[#141915]/88 to-[#141915]/65 lg:hidden" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#141915] via-[#141915]/92 via-50% to-[#141915]/30" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#141915] via-[#141915]/75 to-transparent max-w-4xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141915] via-[#141915]/25 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141915]/85 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181E19]/90 backdrop-blur-sm border border-white/15 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-6">
              <Compass size={14} aria-hidden="true" />
              {badgeText}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#F6F2EA] leading-[1.12] mb-4">
              {h1}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-[#C2A675] mb-6">
              {hookSubtitle}
            </p>

            <div className="space-y-4 text-base sm:text-lg text-[#EAE4D7] font-light leading-relaxed mb-8">
              {heroParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/contacto"
                onClick={() =>
                  trackCtaClick(
                    `${trackingPrefix}_hero`,
                    'Coordinar una primera entrevista',
                    '/contacto'
                  )
                }
                className="inline-flex items-center gap-3 bg-[#C2A675] text-[#141915] px-7 py-4 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-[#D0B788] transition-all shadow-lg"
              >
                Coordinar una primera entrevista
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(`${trackingPrefix}_hero`, waHref)}
                className="inline-flex items-center gap-3 bg-[#181E19]/95 backdrop-blur-sm text-[#F6F2EA] border border-white/25 px-7 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/10 transition-all"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {children}

      {/* REFERENCIA DE AUTORÍA Y DIRECCIÓN CLÍNICA */}
      <section className="py-14 bg-[#181E19] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#141915] border border-white/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase">
                <ShieldCheck size={15} aria-hidden="true" />
                Dirección y enfoque institucional
              </div>
              <p className="text-sm sm:text-base text-[#EAE4D7] font-light leading-relaxed">
                Contenido clínico revisado en el marco de El Faro Argentina (Mar del Plata, desde 1993), proyecto fundado por{' '}
                <strong className="font-medium text-[#F6F2EA]">Alejandro García</strong> —Psicología Social, intervención psicosocial, desarrollo humano y adicciones, con más de 30 años acompañando procesos y formación en Italia, Francia y Países Bajos— junto al equipo interdisciplinario de la{' '}
                <Link to="/quienes-lo-hacemos" className="text-[#C2A675] underline underline-offset-4 hover:text-[#F6F2EA]">
                  institución
                </Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PREGUNTAS FRECUENTES */}
      <section className="py-20 bg-[#141915] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQBlock
            faqs={faqs}
            title={faqTitle}
            variant="dark"
            bgClass="bg-[#1B231C] rounded-3xl border border-[#6F7C63]/30 px-6 sm:px-10 py-14 sm:py-16"
          />
        </div>
      </section>

      {/* ENLACES RELACIONADOS */}
      <section className="py-20 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#F6F2EA] mb-8">
            Espacios y lecturas relacionadas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedLinks.map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="group p-6 bg-[#141915] rounded-2xl border border-white/10 hover:border-[#6F7C63]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-lg text-[#F6F2EA] group-hover:text-[#C2A675] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#C8C4BA] font-light">{item.desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-end text-[#C2A675]">
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CIERRE / CTA */}
      <section className="py-24 bg-[#141915]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif mb-6 text-[#F6F2EA]">{closingTitle}</h2>
          <p className="text-lg text-[#C8C4BA] font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            {closingText}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contacto"
              onClick={() =>
                trackCtaClick(
                  `${trackingPrefix}_cierre`,
                  'Coordinar primera entrevista',
                  '/contacto'
                )
              }
              className="inline-flex items-center justify-center gap-3 bg-[#C2A675] text-[#141915] px-9 py-4 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-[#D0B788] transition-all shadow-lg"
            >
              Coordinar una primera entrevista
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`${trackingPrefix}_cierre`, waHref)}
              className="inline-flex items-center justify-center gap-3 bg-[#181E19] text-[#F6F2EA] border border-white/25 px-9 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/10 transition-all"
            >
              Hablemos por WhatsApp
            </a>

            <a
              href="tel:+542234921953"
              onClick={() => trackPhoneClick(`${trackingPrefix}_cierre`, '+542234921953')}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/25 text-[#F6F2EA] font-medium rounded-full hover:bg-white/10 transition-colors text-sm tracking-wide uppercase"
            >
              Llamar al (0223) 492-1953
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
