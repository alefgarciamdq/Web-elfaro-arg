import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, ShieldCheck } from 'lucide-react';
import { Head } from 'vite-react-ssg';
import JsonLd from './JsonLd';
import FAQBlock from './FAQBlock';
import { trackWhatsAppClick, trackPhoneClick, trackCtaClick } from '../utils/telemetry';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';
import { SITE_URL } from '../config/site';

const IMG_FAMILIAR_BASE =
  'https://res.cloudinary.com/dwv5ehc6e/image/upload';
const IMG_FAMILIAR_PATH =
  'v1796546217/mifaro/argentina/terapia-familiar-mar-del-plata.png';
const IMG_FAMILIAR_OG = `${IMG_FAMILIAR_BASE}/f_auto,q_auto,w_1200/${IMG_FAMILIAR_PATH}`;
const IMG_FAMILIAR_SRCSET = [
  `${IMG_FAMILIAR_BASE}/f_auto,q_auto,w_800/${IMG_FAMILIAR_PATH} 800w`,
  `${IMG_FAMILIAR_BASE}/f_auto,q_auto,w_1200/${IMG_FAMILIAR_PATH} 1200w`,
  `${IMG_FAMILIAR_BASE}/f_auto,q_auto,w_1448/${IMG_FAMILIAR_PATH} 1448w`,
].join(', ');

export default function TerapiaFamiliarMarDelPlata() {
  const ejesTematicos = [
    {
      title: 'El malestar individual dentro del sistema familiar',
      description:
        'Acompañamos situaciones donde el sufrimiento de una persona —sin responsabilizar a la familia por su origen— impacta en la vida cotidiana de todo el grupo y requiere ser pensado en red.',
    },
    {
      title: 'Comunicación y patrones vinculares',
      description:
        'Conversaciones que escalan rápido, silencios defensivos o circuitos repetitivos donde cada intento de hablar termina generando más distancia.',
    },
    {
      title: 'Roles familiares y lugares cristalizados',
      description:
        'Dinámicas en las que cada integrante queda fijado en un lugar rígido —quien cuida, quien preocupa, quien calla— dificultando que el sistema se adapte a los cambios.',
    },
    {
      title: 'Límites, crianza y convivencia',
      description:
        'Desacuerdos entre adultos o dificultades para sostener acuerdos claros en casa con firmeza y cuidado, sin caer en el desgaste permanente.',
    },
    {
      title: 'Adolescencia',
      description:
        'Etapas en las que un hijo o hija se aísla, cambia su forma de vincularse o rechaza el diálogo, generando desorientación y angustia en los referentes adultos.',
    },
    {
      title: 'Conflictos intergeneracionales',
      description:
        'Desencuentros entre padres, madres, hijos adultos o abuelos alrededor de la autonomía, el cuidado mutuo y las expectativas heredadas.',
    },
    {
      title: 'Separaciones y familias ensambladas',
      description:
        'Reorganización de los vínculos, la convivencia y los lugares de crianza tras una separación o la conformación de nuevos proyectos familiares.',
    },
    {
      title: 'Duelos y cambios vitales',
      description:
        'Procesos complejos tras pérdidas significativas, enfermedades, mudanzas o crisis económicas que modifican el equilibrio habitual de la casa.',
    },
    {
      title: 'Consumos problemáticos y dinámicas familiares',
      description:
        'Cuando el consumo de un integrante empieza a organizar los horarios, los miedos y las decisiones de todos, trabajamos tanto con quien consume como con su red familiar.',
    },
    {
      title: 'Recursos propios para construir nuevas respuestas',
      description:
        'Identificar qué recursos ya existen en la familia y qué acuerdos nuevos pueden habilitar un modo distinto de acompañarse y cuidarse.',
    },
  ];

  const faqsFamilia: FAQ[] = [
    {
      question: '¿Tiene que venir toda la familia?',
      answer:
        'No necesariamente. La terapia familiar no exige que concurran todos desde el inicio. Con frecuencia el proceso comienza con los padres, con uno de ellos o con quien siente la necesidad de consultar. Desde esa primera instancia evaluamos quiénes y en qué momentos conviene que participen.',
    },
    {
      question: '¿Puede empezar una sola persona?',
      answer:
        'Sí. Muchas consultas familiares comienzan porque una madre, un padre, un hijo adulto o un referente siente que las respuestas que venía intentando ya no alcanzan. Una primera entrevista permite ordenar la situación y definir cómo continuar.',
    },
    {
      question: '¿Qué pasa si mi hijo adolescente no quiere venir?',
      answer:
        'Es muy frecuente que un adolescente no quiera participar al comienzo. En esos casos podemos iniciar el trabajo con los adultos responsables, comprender qué está ocurriendo en la convivencia y pensar cómo abordar la situación sin convertir la consulta en una imposición.',
    },
    {
      question: '¿Cómo trabajamos cuando hay un consumo problemático?',
      answer:
        'En El Faro entendemos que los consumos problemáticos afectan a todo el entramado vincular, aunque nunca responsabilizamos a los familiares por la adicción. Trabajamos con la persona y también ofrecemos orientación y espacio terapéutico para su familia, articulando con nuestros dispositivos ambulatorios en Mar del Plata cuando hace falta.',
    },
    {
      question: '¿Cómo es la primera entrevista?',
      answer:
        'Es un espacio tranquilo de escucha y evaluación. Nos encontramos para conocer qué los trae a consultar, comprender el contexto familiar y ordenar prioridades sin juicios ni culpas. Al finalizar, pensamos juntos qué encuadre tiene más sentido.',
    },
    {
      question: '¿Podemos realizar parte del proceso online?',
      answer:
        'Sí. El Faro atiende de manera presencial en Mar del Plata (Garay 2073) y también cuenta con modalidad online. Según la situación familiar y la ubicación de sus integrantes, evaluamos qué formato resulta más adecuado en cada etapa.',
    },
  ];

  const canonicalUrl = `${SITE_URL}/terapia-familiar-mar-del-plata`;

  return (
    <div className="bg-[#141915] min-h-screen text-[#C8C4BA] selection:bg-[#6F7C63]/30 selection:text-[#F6F2EA]">
      <Head>
        <title>Terapia familiar en Mar del Plata | El Faro</title>
        <meta
          name="description"
          content="Terapia familiar en Mar del Plata. Un abordaje sistémico de los vínculos, la comunicación, los conflictos familiares y los consumos problemáticos."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Terapia familiar en Mar del Plata | El Faro" />
        <meta
          property="og:description"
          content="Terapia familiar en Mar del Plata. Un abordaje sistémico de los vínculos, la comunicación, los conflictos familiares y los consumos problemáticos."
        />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={IMG_FAMILIAR_OG} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Terapia familiar en Mar del Plata | El Faro" />
        <meta
          name="twitter:description"
          content="Terapia familiar en Mar del Plata. Un abordaje sistémico de los vínculos, la comunicación, los conflictos familiares y los consumos problemáticos."
        />
        <meta name="twitter:image" content={IMG_FAMILIAR_OG} />
      </Head>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Terapia familiar en Mar del Plata',
          description:
            'Terapia familiar en Mar del Plata. Un abordaje sistémico de los vínculos, la comunicación, los conflictos familiares y los consumos problemáticos.',
          serviceType: 'Terapia familiar',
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
              name: 'Terapia familiar en Mar del Plata',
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
            src={IMG_FAMILIAR_OG}
            srcSet={IMG_FAMILIAR_SRCSET}
            sizes="100vw"
            alt="Ilustración editorial de una conversación terapéutica familiar con madre, padre, hijo adolescente y terapeuta en un espacio cálido con referencia al faro"
            width={1448}
            height={1086}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[66%_28%] opacity-50 blur-[1.5px] scale-[1.03] filter contrast-[1.04]"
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
                <Users size={14} />
                Abordaje sistémico · Familia
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#F6F2EA] leading-[1.12] mb-4">
                Terapia familiar en Mar del Plata
              </h1>

              <p className="font-serif italic text-xl sm:text-2xl text-[#C2A675] mb-6">
                Cuando el problema empieza a atravesar a toda la familia.
              </p>

              <div className="space-y-4 text-base sm:text-lg text-[#EAE4D7] font-light leading-relaxed mb-8">
                <p>
                  A veces una familia llega a consulta preocupada por uno de sus integrantes. Un hijo que se aísla, una conducta que preocupa, discusiones que se repiten o un consumo que empieza a organizar la vida de todos.
                </p>
                <p>
                  Pero lo que expresa una persona no siempre puede comprenderse de manera aislada.
                </p>
                <p>
                  En El Faro trabajamos desde una mirada sistémica, atendiendo tanto al malestar individual como al contexto de relaciones en el que aparece.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contacto"
                  onClick={() =>
                    trackCtaClick('familia_hero', 'Coordinar una primera entrevista', '/contacto')
                  }
                  className="inline-flex items-center gap-3 bg-[#6F7C63] text-[#F6F2EA] px-7 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-[#5E6B53] transition-all shadow-lg"
                >
                  Coordinar una primera entrevista
                  <ArrowRight size={18} />
                </Link>

                <a
                  href="https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20sobre%20terapia%20familiar%20en%20El%20Faro."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      'familia_hero',
                      'https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20sobre%20terapia%20familiar%20en%20El%20Faro.'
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

      {/* 2. PRINCIPIO TERAPÉUTICO CENTRAL */}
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
              Principio terapéutico central
            </div>

            <div className="border-l-2 border-[#C2A675] pl-6 sm:pl-8 py-2 space-y-6 text-lg sm:text-xl text-[#F6F2EA] font-light leading-relaxed">
              <p>
                El trabajo terapéutico familiar no busca responsables ni culpables. Busca que el propio sistema familiar pueda encontrar respuestas a las dificultades que se generan y sostienen en sus propias dinámicas.
              </p>
              <p>
                No abordamos solamente a la persona que contiene el malestar, sino también el entramado de relaciones del que forma parte. Trabajamos sobre las formas de comunicación, los roles, los límites y los patrones vinculares que pueden contribuir a sostener ese malestar.
              </p>
              <p>
                Nuestra tarea no consiste en ofrecer soluciones desde afuera, sino en facilitar un proceso en el que la propia familia pueda reconocer sus recursos, construir nuevas respuestas y transformar sus modos de relacionarse.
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
              Temáticas que acompañamos en el espacio familiar
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Cada familia trae una historia singular. Mirar las dinámicas compartidas no implica culpar a nadie por el sufrimiento individual, sino abrir posibilidades de cuidado mutuo y cambio real.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {ejesTematicos.map((eje, idx) => (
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
        </div>
      </section>

      {/* 4. SECCIÓN EDITORIAL: NO HACE FALTA QUE TODOS ESTÉN PREPARADOS */}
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
              No hace falta que todos estén preparados para empezar.
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              <p>Una consulta familiar puede comenzar con una sola persona.</p>
              <p>
                A veces es una madre, un padre, un hijo adulto o alguien que empieza a reconocer que las respuestas que hasta ahora intentaba ya no están funcionando.
              </p>
              <p>
                La primera entrevista permite comprender la situación y evaluar quiénes conviene que participen y de qué manera.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. PREGUNTAS FRECUENTES */}
      <section className="py-20 bg-[#141915] border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQBlock
            faqs={faqsFamilia}
            title="Preguntas frecuentes sobre terapia familiar"
            variant="dark"
            bgClass="bg-[#1B231C] rounded-3xl border border-[#6F7C63]/30 px-6 sm:px-10 py-14 sm:py-16"
          />
        </div>
      </section>

      {/* 6. ENLACES RELACIONADOS */}
      <section className="py-20 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-serif text-[#F6F2EA] mb-8">
            Espacios y lecturas relacionadas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Terapia de pareja',
                desc: 'Dinámicas vinculares y acuerdos en la pareja',
                link: '/terapia-pareja-mar-del-plata',
              },
              {
                title: 'Adicciones en Mar del Plata',
                desc: 'Acompañamiento ambulatorio y orientación familiar',
                link: '/adicciones-mar-del-plata',
              },
              {
                title: 'Las Voces del Faro',
                desc: 'Relatos sobre acompañar a un hijo o familiar',
                link: '/voces',
              },
              {
                title: 'Adicciones y familia',
                desc: 'Lectura sobre cómo se reorganiza la vida familiar',
                link: '/lecturas/cuando-las-adicciones-organizan-la-vida-familiar',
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
            Hablemos sobre lo que está pasando en tu familia.
          </h2>
          <p className="text-lg text-[#C8C4BA] font-light leading-relaxed mb-10 max-w-2xl mx-auto">
            Atención presencial en Garay 2073, Mar del Plata, y modalidad online. Un primer encuentro para escuchar y ordenar cómo seguir.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contacto"
              onClick={() =>
                trackCtaClick('familia_cierre', 'Coordinar primera entrevista', '/contacto')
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
                  'familia_cierre',
                  'https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro.'
                )
              }
              className="inline-flex items-center justify-center gap-3 bg-[#181E19] text-[#F6F2EA] border border-white/15 px-9 py-4 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/5 transition-all"
            >
              Hablemos por WhatsApp
            </a>

            <a
              href="tel:+542234921953"
              onClick={() => trackPhoneClick('familia_cierre', '+542234921953')}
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
