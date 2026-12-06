import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShieldCheck, AlertCircle } from 'lucide-react';
import { Head } from 'vite-react-ssg';
import JsonLd from './JsonLd';
import FAQBlock from './FAQBlock';
import { trackWhatsAppClick, trackPhoneClick, trackCtaClick } from '../utils/telemetry';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';
import { SITE_URL } from '../config/site';

const IMG_PAREJA_BASE =
  'https://res.cloudinary.com/dwv5ehc6e/image/upload';
const IMG_PAREJA_PATH =
  'v1796546218/mifaro/argentina/terapia-pareja-mar-del-plata.png';
const IMG_PAREJA_OG = `${IMG_PAREJA_BASE}/f_auto,q_auto,w_1200/${IMG_PAREJA_PATH}`;
const IMG_PAREJA_SRCSET = [
  `${IMG_PAREJA_BASE}/f_auto,q_auto,w_800/${IMG_PAREJA_PATH} 800w`,
  `${IMG_PAREJA_BASE}/f_auto,q_auto,w_1200/${IMG_PAREJA_PATH} 1200w`,
  `${IMG_PAREJA_BASE}/f_auto,q_auto,w_1448/${IMG_PAREJA_PATH} 1448w`,
].join(', ');

export default function TerapiaParejaMarDelPlata() {
  const ejesPareja = [
    {
      title: 'Conversaciones que terminan siempre igual',
      description:
        'Charlas cotidianas que escalan hacia el mismo desacuerdo o malentendido, sin que ninguno de los dos logre frenar el circuito.',
    },
    {
      title: 'Silencios y distancia emocional',
      description:
        'Cuando evitar el conflicto se vuelve costumbre y el silencio termina instalando una frialdad difícil de nombrar.',
    },
    {
      title: 'Desgaste acumulado',
      description:
        'Sensación de cansancio sostenido en el vínculo, donde la rutina diaria pesa más que el encuentro.',
    },
    {
      title: 'Confianza y cercanía',
      description:
        'Heridas en la confianza, desconexión afectiva o la sensación de haberse vuelto desconocidos compartiendo un mismo techo.',
    },
    {
      title: 'Reproches y conflictos recurrentes',
      description:
        'Volver una y otra vez sobre escenas pasadas sin lograr construir acuerdos nuevos ni aliviar la tensión presente.',
    },
    {
      title: 'Crianza y convivencia',
      description:
        'Diferencias en la organización de la casa, los criterios de crianza o los límites cotidianos que terminan erosionando la pareja.',
    },
    {
      title: 'Dependencias emocionales',
      description:
        'Vínculos atravesados por el miedo a perder al otro, la sobreexigencia o la dificultad para sostener espacios propios.',
    },
    {
      title: 'Crisis y cambios vitales',
      description:
        'Duelos, mudanzas, cambios laborales, llegada de los hijos o transiciones personales que modificaron el proyecto común.',
    },
    {
      title: 'Decisiones acerca de continuar o separarse',
      description:
        'Preguntas abiertas sobre el futuro de la relación que necesitan un espacio cuidado para ser pensadas con honestidad.',
    },
  ];

  const faqsPareja: FAQ[] = [
    {
      question: '¿Cuándo conviene consultar?',
      answer:
        'Conviene consultar cuando las discusiones se vuelven repetitivas, cuando el silencio o la distancia emocional ocupan demasiado espacio, o cuando sienten que cada intento de acercamiento termina en el mismo lugar. No hace falta esperar a una ruptura para pedir orientación.',
    },
    {
      question: '¿Tenemos que venir los dos?',
      answer:
        'Lo habitual en un proceso de pareja es trabajar con ambos integrantes cuando es posible. Sin embargo, si uno de los dos todavía no está dispuesto o listo, una primera entrevista individual puede ayudar a ordenar qué está pasando y evaluar cómo seguir.',
    },
    {
      question: '¿Qué pasa si uno quiere separarse y el otro no?',
      answer:
        'Es una consulta frecuente. Trabajamos para que cada persona pueda expresar lo que siente, lo que necesita y los límites que encuentra hoy en la relación, sin convertir el espacio en un juicio ni en una disputa sobre quién tiene razón.',
    },
    {
      question: '¿La terapia busca evitar una separación?',
      answer:
        'No. Un proceso terapéutico de pareja no tiene como objetivo sostener la relación a cualquier precio. A veces permite recuperar el encuentro y construir nuevos acuerdos; otras veces ayuda a comprender que una etapa está terminando y a transitar una separación de forma más cuidada.',
    },
    {
      question: '¿Cómo es la primera entrevista?',
      answer:
        'Es un encuentro de escucha y evaluación para entender qué los trae a consultar, qué dinámicas se repiten entre ambos y qué esperan del proceso. No se buscan culpables ni se imponen soluciones desde afuera.',
    },
    {
      question: '¿Podemos realizar parte del proceso online?',
      answer:
        'Sí. Atendemos de forma presencial en nuestra sede de Mar del Plata (Garay 2073) y también contamos con modalidad online cuando la situación o los tiempos de la pareja lo requieren.',
    },
  ];

  const canonicalUrl = `${SITE_URL}/terapia-pareja-mar-del-plata`;

  return (
    <div className="bg-[#141915] min-h-screen text-[#C8C4BA] selection:bg-[#6F7C63]/30 selection:text-[#F6F2EA]">
      <Head>
        <title>Terapia de pareja en Mar del Plata | El Faro</title>
        <meta
          name="description"
          content="Terapia de pareja en Mar del Plata. Un espacio para comprender los conflictos, revisar las dinámicas vinculares y encontrar nuevas formas de relacionarse."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Terapia de pareja en Mar del Plata | El Faro" />
        <meta
          property="og:description"
          content="Terapia de pareja en Mar del Plata. Un espacio para comprender los conflictos, revisar las dinámicas vinculares y encontrar nuevas formas de relacionarse."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={IMG_PAREJA_OG} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Terapia de pareja en Mar del Plata | El Faro" />
        <meta
          name="twitter:description"
          content="Terapia de pareja en Mar del Plata. Un espacio para comprender los conflictos, revisar las dinámicas vinculares y encontrar nuevas formas de relacionarse."
        />
        <meta name="twitter:image" content={IMG_PAREJA_OG} />
      </Head>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Terapia de pareja en Mar del Plata',
          description:
            'Terapia de pareja en Mar del Plata. Un espacio para comprender los conflictos, revisar las dinámicas vinculares y encontrar nuevas formas de relacionarse.',
          serviceType: 'Terapia de pareja',
          provider: {
            '@type': 'Organization',
            name: 'El Faro Argentina',
            url: SITE_URL,
            telephone: '+54 223 4921953',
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
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Terapia de pareja en Mar del Plata',
              item: canonicalUrl,
            },
          ],
        }}
      />

      {/* 1. HERO EDITORIAL ATMOSFÉRICO */}
      <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-32 overflow-hidden bg-[#141915] border-b border-white/10 min-h-[640px] lg:min-h-[720px] flex items-center">
        {/* Fondo ilustrativo ambiental integrado */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={IMG_PAREJA_OG}
            srcSet={IMG_PAREJA_SRCSET}
            sizes="100vw"
            alt="Ilustración editorial de dos adultos conversando con una terapeuta en un consultorio luminoso con un cuadro de un faro"
            width={1448}
            height={1086}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[62%_26%] opacity-50 blur-[1.5px] scale-[1.03] filter contrast-[1.04]"
          />
          {/* Móvil: degradado vertical profundo para máxima legibilidad */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141915] via-[#141915]/88 to-[#141915]/65 lg:hidden" />
          {/* Desktop: fundido horizontal de izquierda a derecha */}
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#141915] via-[#141915]/92 via-50% to-[#141915]/30" />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#141915] via-[#141915]/75 to-transparent max-w-4xl" />
          {/* Fundidos superior e inferior */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#141915] via-[#141915]/25 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#141915]/85 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181E19]/90 backdrop-blur-sm border border-white/10 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-6">
                <Heart size={14} />
                Vínculos · Pareja
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#F6F2EA] leading-[1.12] mb-4">
                Terapia de pareja en Mar del Plata
              </h1>

              <p className="font-serif italic text-xl sm:text-2xl text-[#C2A675] mb-6">
                Cuando estar juntos ya no significa encontrarse.
              </p>

              <div className="space-y-4 text-base sm:text-lg text-[#EAE4D7] font-light leading-relaxed mb-8">
                <p>
                  Hay parejas que siguen compartiendo una casa, una rutina, proyectos e incluso afecto, pero que han dejado de encontrar una forma de hablar de lo que les pasa.
                </p>
                <p>
                  Las conversaciones se convierten en discusiones. Los silencios empiezan a ocupar demasiado espacio. Cada intento de acercamiento parece terminar en el mismo lugar.
                </p>
                <p>
                  A veces no es la falta de amor lo que dificulta el encuentro, sino una dinámica vincular que ninguno de los dos sabe ya cómo transformar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contacto"
                  onClick={() =>
                    trackCtaClick('pareja_hero', 'Coordinar una primera entrevista', '/contacto')
                  }
                  className="inline-flex items-center gap-3 bg-[#6F7C63] text-[#F6F2EA] px-7 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-[#5E6B53] transition-all shadow-lg"
                >
                  Coordinar una primera entrevista
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20sobre%20terapia%20de%20pareja%20en%20El%20Faro."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      'pareja_hero',
                      'https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20sobre%20terapia%20de%20pareja%20en%20El%20Faro.'
                    )
                  }
                  className="inline-flex items-center gap-3 bg-[#181E19]/90 backdrop-blur-sm text-[#F6F2EA] border border-white/15 px-7 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/5 transition-all"
                >
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PRINCIPIO TERAPÉUTICO */}
      <section className="py-24 bg-[#181E19] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase">
              <ShieldCheck size={16} />
              Principio terapéutico
            </div>

            <div className="border-l-2 border-[#C2A675] pl-6 sm:pl-8 py-2 space-y-6 text-lg sm:text-xl text-[#F6F2EA] font-light leading-relaxed">
              <p>
                El trabajo terapéutico de pareja no busca determinar quién tiene razón, señalar responsables ni sostener una relación a cualquier precio.
              </p>
              <p>
                Busca comprender qué se construye entre ambos, qué dinámicas se repiten y qué formas de relacionarse necesitan ser revisadas.
              </p>
              <p>
                No se trata de imponer respuestas desde afuera, sino de facilitar un espacio en el que cada persona pueda reconocer su experiencia, comprender la del otro y construir decisiones más conscientes.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. DESARROLLO TERAPÉUTICO */}
      <section className="py-24 bg-[#141915] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="max-w-3xl mb-14"
          >
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Situaciones habituales en el vínculo de pareja
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              En los conflictos vinculares cotidianos, el sufrimiento suele nacer de la interacción entre ambos y no de una única persona. Revisar esa dinámica permite salir de la lógica del reproche.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {ejesPareja.map((eje, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="p-7 rounded-2xl bg-[#181E19] border border-white/10 hover:border-[#6F7C63]/40 transition-colors"
              >
                <h3 className="text-xl font-serif text-[#F6F2EA] mb-3">{eje.title}</h3>
                <p className="text-sm sm:text-base text-[#C8C4BA] font-light leading-relaxed">
                  {eje.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Distinción clínica sobre violencia, abuso o control coercitivo */}
          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#181E19] border border-[#C2A675]/30 flex flex-col sm:flex-row gap-4 items-start">
            <AlertCircle className="text-[#C2A675] shrink-0 mt-1" size={22} />
            <div className="space-y-2">
              <h3 className="font-serif text-xl text-[#F6F2EA]">
                Distinción importante frente a situaciones de violencia o abuso
              </h3>
              <p className="text-sm sm:text-base text-[#C8C4BA] font-light leading-relaxed">
                Los conflictos vinculares ordinarios deben distinguirse claramente de las situaciones de violencia, abuso o control coercitivo. Cuando existen amenazas, intimidación o sometimiento, se requiere una evaluación específica y un resguardo individual que pueden hacer inadecuado un abordaje conjunto de pareja.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN EDITORIAL: NO SIEMPRE EL OBJETIVO ES SEGUIR JUNTOS */}
      <section className="py-24 bg-[#181E19] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA]">
              No siempre el objetivo es seguir juntos.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              <p>
                Un proceso terapéutico de pareja no tiene necesariamente como finalidad conservar la relación.
              </p>
              <p>
                En ocasiones permite recuperar el encuentro y construir nuevos acuerdos. En otras, ayuda a comprender que una etapa está terminando y a transitar esa decisión de una manera más cuidada.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. PREGUNTAS FRECUENTES */}
      <section className="py-20 bg-[#141915] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQBlock
            faqs={faqsPareja}
            title="Preguntas frecuentes sobre terapia de pareja"
            variant="dark"
            bgClass="bg-[#1B231C] rounded-3xl border border-[#6F7C63]/30 px-6 sm:px-10 py-14 sm:py-16"
          />
        </div>
      </section>

      {/* 6. ENLACES RELACIONADOS */}
      <section className="py-20 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#F6F2EA] mb-8">
            Otros espacios de El Faro
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Terapia familiar',
                desc: 'Abordaje sistémico de la familia y la convivencia',
                link: '/terapia-familiar-mar-del-plata',
              },
              {
                title: 'Psicología en Mar del Plata',
                desc: 'Psicoterapia individual y grupal',
                link: '/psicologo-mar-del-plata',
              },
              {
                title: 'Cómo pedir ayuda',
                desc: 'Orientación para dar el primer paso',
                link: '/como-pedir-ayuda-psicologia-mar-del-plata',
              },
              {
                title: 'Lecturas del Faro',
                desc: 'Reflexiones sobre vínculos y salud mental',
                link: '/lecturas',
              },
            ].map((item, i) => (
              <Link
                key={i}
                to={item.link}
                className="group p-6 bg-[#141915] rounded-2xl border border-white/10 hover:border-[#6F7C63]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-lg text-[#F6F2EA] group-hover:text-[#C2A675] transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#9A968D] font-light">{item.desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-end text-[#C2A675]">
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CIERRE / CTA */}
      <section className="py-24 bg-[#141915]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif mb-6 text-[#F6F2EA]">
            Un espacio cuidado para pensar lo que está pasando entre ustedes.
          </h2>
          <p className="text-lg text-[#C8C4BA] font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            Atención presencial en Garay 2073, Mar del Plata, y modalidad online. Coordiná una primera entrevista sin compromiso.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contacto"
              onClick={() =>
                trackCtaClick('pareja_cierre', 'Coordinar primera entrevista', '/contacto')
              }
              className="inline-flex items-center justify-center gap-3 bg-[#6F7C63] text-[#F6F2EA] px-9 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-[#5E6B53] transition-all shadow-lg"
            >
              Coordinar una primera entrevista
              <ArrowRight size={18} />
            </Link>

            <a
              href="https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick(
                  'pareja_cierre',
                  'https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro.'
                )
              }
              className="inline-flex items-center justify-center gap-3 bg-[#181E19] text-[#F6F2EA] border border-white/15 px-9 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/5 transition-all"
            >
              Hablemos por WhatsApp
            </a>

            <a
              href="tel:+542234921953"
              onClick={() => trackPhoneClick('pareja_cierre', '+542234921953')}
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-[#F6F2EA] font-medium rounded-full hover:bg-white/5 transition-colors text-sm tracking-wide uppercase"
            >
              Llamar al (0223) 492-1953
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
