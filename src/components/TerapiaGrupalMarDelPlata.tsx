import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import AmbientPhotoSection from './AmbientPhotoSection';
import { FASE5_IMAGES } from '../data/fase5Images';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';

export default function TerapiaGrupalMarDelPlata() {
  const pilaresOrigen = [
    {
      title: 'Escucha sin juicio ni consejos apresurados',
      description:
        'En Grupos Origen la prioridad es que cada persona pueda decir lo que está viviendo sin ser corregida ni reducida a una etiqueta.',
    },
    {
      title: 'Reconocerse en la experiencia del otro',
      description:
        'Escuchar cómo otro atraviesa una recaída, una culpa familiar o una decisión difícil rompe la sensación de estar solo con algo indecible.',
    },
    {
      title: 'Continuidad ambulatoria en Mar del Plata',
      description:
        'El grupo sostiene el entre-sesiones de la vida cotidiana: trabajo, casa, vínculos reales y desafíos diarios sin aislar a la persona en una internación.',
    },
    {
      title: 'Coordinación clínica estable',
      description:
        'Cada grupo está acompañado por profesionales de El Faro que cuidan el encuadre, la confidencialidad y el proceso singular de cada integrante.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Qué diferencia hay entre Grupos Origen y Grupos Marea?',
      answer:
        'Grupos Origen reúne el encuadre fundacional de terapia grupal centrada en la palabra, la escucha y el sostén cotidiano. Grupos Marea trabaja con foco en el movimiento emocional, la contención compartida y los tránsitos de cambio frente a crisis vitales o consumos.',
    },
    {
      question: '¿Cómo ingreso a un grupo terapéutico en Mar del Plata?',
      answer:
        'El ingreso siempre comienza con una entrevista previa de admisión individual. Allí conocemos tu historia y acordamos en qué grupo y momento conviene integrarte.',
    },
    {
      question: '¿Los grupos son únicamente para personas con adicciones?',
      answer:
        'No. Contamos con espacios grupales orientados a tratamientos ambulatorios para adicciones en Mar del Plata y también grupos de acompañamiento emocional para crisis vinculares, duelos o ansiedad.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="terapia-grupal-mar-del-plata"
      titleTag="Terapia grupal en Mar del Plata | Grupos Origen y Grupos Marea | El Faro"
      metaDescription="Terapia grupal en Mar del Plata en El Faro. Grupos terapéuticos Origen y Marea para acompañamiento emocional, vínculos y tratamientos ambulatorios para adicciones."
      serviceName="Terapia grupal en Mar del Plata"
      serviceType="Terapia grupal y grupos terapéuticos"
      breadcrumbParent={{
        name: 'Espacios terapéuticos',
        path: '/espacios-terapeuticos-mar-del-plata',
      }}
      heroImage={FASE5_IMAGES.terapiaGrupal}
      heroObjectPosition="object-[62%_28%]"
      badgeText="Espacios terapéuticos · Terapia grupal"
      h1="Terapia grupal en Mar del Plata"
      hookSubtitle="Escuchar a otros suele devolver las palabras que a uno le faltaban."
      heroParagraphs={[
        'El sufrimiento emocional y los consumos problemáticos tienden a encerrar a la persona en silencio, vergüenza o explicaciones que ya no alcanzan.',
        'En los grupos terapéuticos de El Faro en Mar del Plata el encuentro con pares coordinado por un equipo clínico transforma el aislamiento en pertenencia, espejo honesto y sostén sostenido en el tiempo.',
      ]}
      trackingPrefix="terapia_grupal"
      whatsappMessage="Hola, quisiera consultar por los grupos de terapia grupal en El Faro Mar del Plata."
      faqs={faqs}
      faqTitle="Preguntas frecuentes sobre terapia grupal"
      relatedLinks={[
        {
          title: 'Espacios terapéuticos',
          desc: 'Todos los dispositivos de El Faro en Mar del Plata',
          link: '/espacios-terapeuticos-mar-del-plata',
        },
        {
          title: 'Adicciones en Mar del Plata',
          desc: 'Tratamiento ambulatorio y orientación familiar',
          link: '/adicciones-mar-del-plata',
        },
        {
          title: 'Psicodrama',
          desc: 'Escena terapéutica y expresión en grupo',
          link: '/psicodrama-mar-del-plata',
        },
        {
          title: 'Bonding Therapy',
          desc: 'Regulación afectiva y apego en vínculo',
          link: '/bonding-mar-del-plata',
        },
      ]}
      closingTitle="No tenés que atravesar esto en silencio."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Coordinamos una entrevista inicial para evaluar qué grupo terapéutico acompaña mejor tu momento."
    >
      {/* SECCIÓN GRUPOS ORIGEN */}
      <section className="py-24 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="max-w-3xl mb-14"
          >
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-4">
              <Users size={16} />
              Grupos Origen
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              La ronda donde la palabra vuelve a tener peso
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Desde los inicios de El Faro en 1993, el grupo terapéutico funciona como un espacio vivo de honestidad, cuidado y responsabilidad compartida.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {pilaresOrigen.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className="p-7 rounded-2xl bg-[#141915] border border-white/10 hover:border-[#6F7C63]/40 transition-colors"
              >
                <h3 className="text-xl font-serif text-[#F6F2EA] mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#C8C4BA] font-light leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN GRUPOS MAREA */}
      <AmbientPhotoSection
        image={FASE5_IMAGES.gruposMarea}
        eyebrow="Grupos Marea"
        title="Atravesar la marea emocional sin soltar el rumbo"
        paragraphs={[
          'Hay etapas donde las emociones suben y bajan con fuerza: duelos recientes, comienzos de abstinencia, cambios familiares o momentos de mucha exigencia.',
          'En Grupos Marea trabajamos en ronda cercana —como alrededor de un mate compartido— para sostener los vaivenes sin perder el faro ni volver a respuestas que lastiman.',
        ]}
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_35%]"
      />

      {/* SECCIÓN AQUÍ Y AHORA */}
      <AmbientPhotoSection
        image={FASE5_IMAGES.aquiYAhora}
        eyebrow="Aquí y ahora"
        title="Frenar la prisa para escucharse de verdad"
        paragraphs={[
          'Antes de responder desde la defensa o la urgencia, el grupo entrena la pausa: respirar, registrar qué se mueve por dentro y hablar desde lo que está pasando hoy.',
          'Ese anclaje en el presente es uno de los pilares del acompañamiento emocional en El Faro.',
        ]}
        bgTone="secondary"
        align="right"
        objectPosition="object-[55%_25%]"
      />
    </Fase5PageLayout>
  );
}
