import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import AmbientPhotoSection from './AmbientPhotoSection';
import { FASE5_IMAGES } from '../data/fase5Images';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';

export default function EspaciosTerapeuticosMarDelPlata() {
  const principios = [
    {
      title: 'Cuerpo, escena y vínculo como lugar de cambio',
      description:
        'Hay dolores que no alcanzan a ordenarse solo desde la explicación racional. Trabajar en grupo, en escena o desde la presencia corporal permite experimentar respuestas nuevas en un encuadre cuidado.',
    },
    {
      title: 'Complemento real para procesos individuales y de adicciones',
      description:
        'En El Faro integramos estos dispositivos con la psicoterapia individual, la terapia familiar y los tratamientos ambulatorios para adicciones en Mar del Plata.',
    },
    {
      title: 'Sin exposición forzada ni consignas rígidas',
      description:
        'Cada persona participa desde su propio ritmo. La escucha grupal no empuja ni juzga: sostiene el tiempo necesario para que aparezca la palabra genuina.',
    },
    {
      title: 'Encuadre presencial en Mar del Plata',
      description:
        'Nos encontramos en Garay 2073 en grupos reducidos y talleres cuidados, con entrevistas previas de admisión para evaluar qué espacio acompaña mejor tu momento.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Qué son los espacios terapéuticos de El Faro en Mar del Plata?',
      answer:
        'Son dispositivos grupales y experienciales —terapia grupal, psicodrama, bonding therapy y talleres expresivos— pensados para complementar el acompañamiento emocional individual, familiar o en tratamientos para adicciones en Mar del Plata.',
    },
    {
      question: '¿Tengo que estar en tratamiento por adicciones para participar?',
      answer:
        'No necesariamente. Muchas personas llegan por crisis vitales, ansiedad, duelos, dificultades vinculares o sensación de estancamiento, y otras los integran dentro de un proceso terapéutico más amplio en El Faro.',
    },
    {
      question: '¿Cómo sé qué espacio terapéutico me conviene?',
      answer:
        'Antes de sumarte a cualquier grupo o taller realizamos una primera entrevista de orientación. Allí escuchamos lo que estás atravesando y pensamos juntos si conviene comenzar por terapia grupal, psicodrama, bonding, taller expresivo o un espacio individual.',
    },
    {
      question: '¿Dónde se realizan los encuentros y cuál es el tamaño de los grupos?',
      answer:
        'Los espacios presenciales funcionan en nuestra sede de Garay 2073, Mar del Plata, en grupos reducidos para cuidar la confidencialidad, la escucha y el seguimiento cercano.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="espacios-terapeuticos-mar-del-plata"
      titleTag="Espacios terapéuticos en Mar del Plata | Psicodrama, grupos y bonding | El Faro"
      metaDescription="Espacios terapéuticos en Mar del Plata: terapia grupal, psicodrama, bonding therapy y talleres expresivos en El Faro. Acompañamiento emocional y tratamientos ambulatorios."
      serviceName="Espacios terapéuticos en Mar del Plata"
      serviceType="Espacios terapéuticos grupales y experienciales"
      heroImage={FASE5_IMAGES.espacios}
      heroObjectPosition="object-[72%_25%]"
      badgeText="Abordaje grupal y experiencial · Mar del Plata"
      h1="Espacios terapéuticos en Mar del Plata"
      hookSubtitle="Cuando pensar a solas ya no alcanza, el encuentro cuidado abre otra salida."
      heroParagraphs={[
        'Hay momentos en los que entender qué nos pasa no basta para destrabarlo. Repetimos respuestas conocidas, cargamos con el desgaste en silencio o sentimos que la palabra sola da vueltas en el mismo lugar.',
        'En El Faro diseñamos espacios terapéuticos y grupos en Mar del Plata —psicodrama, bonding therapy, grupos terapéuticos y talleres expresivos— donde el vínculo, la escena y la escucha compartida habilitan movimientos reales.',
        'Acompañamos procesos de salud mental, crisis vinculares y tratamientos ambulatorios para adicciones desde un encuadre humano, cercano y sin internación.',
      ]}
      trackingPrefix="espacios"
      whatsappMessage="Hola, quisiera consultar por los espacios terapéuticos en El Faro Mar del Plata."
      faqs={faqs}
      faqTitle="Preguntas frecuentes sobre espacios terapéuticos"
      relatedLinks={[
        {
          title: 'Terapia grupal',
          desc: 'Grupos Origen y Grupos Marea en Mar del Plata',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Psicodrama',
          desc: 'Escena, palabra y registro emocional en acción',
          link: '/psicodrama-mar-del-plata',
        },
        {
          title: 'Bonding Therapy',
          desc: 'Cercanía emocional, apego y límites saludables',
          link: '/bonding-mar-del-plata',
        },
        {
          title: 'Talleres terapéuticos',
          desc: 'Escritura, voz, cuerpo, memoria e identidad',
          link: '/talleres-terapeuticos-mar-del-plata',
        },
      ]}
      closingTitle="Encontrá el espacio terapéutico que mejor acompañe tu momento."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Empezamos con una primera entrevista para escucharte y pensar juntos qué encuadre tiene más sentido para vos."
    >
      {/* PRINCIPIOS DEL ENCUADRE */}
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
              <ShieldCheck size={16} />
              Por qué trabajar en espacios compartidos
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              No todo se resuelve en soledad
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Desde 1993 en Mar del Plata sostenemos dispositivos donde el encuentro con otros funciona como espejo, sostén y ensayo seguro de nuevas formas de estar en la propia vida.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {principios.map((item, idx) => (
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

      {/* BANDAS AMBIENTALES INTEGRADAS PARA CADA ESPACIO */}
      <AmbientPhotoSection
        image={FASE5_IMAGES.terapiaGrupal}
        eyebrow="Espacio 01 · Grupos terapéuticos"
        title="Terapia grupal: Grupos Origen y Grupos Marea"
        paragraphs={[
          'Escuchar a otros y sentirse escuchado sin apuro desarma el aislamiento con el que suelen cargarse el malestar emocional o los consumos problemáticos.',
          'Trabajamos con grupos estables y encuadres diferenciados para sostener procesos de cambio reales en Mar del Plata.',
        ]}
        ctaLabel="Conocer terapia grupal"
        ctaTo="/terapia-grupal-mar-del-plata"
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_30%]"
      />

      <AmbientPhotoSection
        image={FASE5_IMAGES.psicodrama}
        eyebrow="Espacio 02 · Escena y palabra"
        title="Psicodrama en Mar del Plata"
        paragraphs={[
          'Poner en escena una conversación pendiente, un límite difícil o una situación que se repite permite verla desde otro lugar y ensayar respuestas distintas.',
          'Más allá del relato intelectual, la escena activa el registro emocional y corporal en un contexto cuidado.',
        ]}
        ctaLabel="Conocer psicodrama"
        ctaTo="/psicodrama-mar-del-plata"
        bgTone="secondary"
        align="right"
        objectPosition="object-[35%_30%]"
      />

      <AmbientPhotoSection
        image={FASE5_IMAGES.bonding}
        eyebrow="Espacio 03 · Regulación y vínculo"
        title="Bonding Therapy"
        paragraphs={[
          'Muchas heridas vinculares dejan miedo a la cercanía o dificultad para pedir sostén. El trabajo en bonding aborda el apego y el contacto emocional cuidado.',
          'Un espacio para revisar defensas, legitimar necesidades afectivas y construir límites más claros sin perder cercanía.',
        ]}
        ctaLabel="Conocer bonding therapy"
        ctaTo="/bonding-mar-del-plata"
        bgTone="primary"
        align="left"
        objectPosition="object-[60%_28%]"
      />

      <AmbientPhotoSection
        image={FASE5_IMAGES.talleresExpresivos}
        eyebrow="Espacio 04 · Expresión y memoria"
        title="Talleres expresivos y terapéuticos"
        paragraphs={[
          'La escritura, la voz, el cuerpo y la memoria abren canales de elaboración cuando la conversación formal queda corta.',
          'Talleres pensados para recuperar ritmo propio, identidad y capacidad de expresión junto a otros.',
        ]}
        ctaLabel="Conocer talleres terapéuticos"
        ctaTo="/talleres-terapeuticos-mar-del-plata"
        bgTone="secondary"
        align="right"
        objectPosition="object-[40%_45%]"
      />

      <AmbientPhotoSection
        image={FASE5_IMAGES.aquiYAhora}
        eyebrow="Presencia transversal"
        title="Aquí y ahora: hacer pausa antes de responder en automático"
        paragraphs={[
          'Transversal a todos nuestros espacios terapéuticos está el entrenamiento en presencia: registrar qué pasa en el cuerpo, la respiración y la emoción en el momento presente.',
          'Frenar la inercia permite elegir cómo responder en lugar de repetir reacciones que ya lastiman.',
        ]}
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_25%]"
      />
    </Fase5PageLayout>
  );
}
