import { motion } from 'framer-motion';
import { HeartHandshake } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import { FASE5_IMAGES } from '../data/fase5Images';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';

export default function BondingMarDelPlata() {
  const ejes = [
    {
      title: 'Apego, cercanía y miedo al rechazo',
      description:
        'Trabajamos sobre esas memorias afectivas que llevan a desconectarse, aguantar en silencio o desconfiar cuando alguien intenta acercarse.',
    },
    {
      title: 'Regulación emocional en vínculo',
      description:
        'Aprender a expresar vulnerabilidad, enojo o necesidad de sostén sin desbordarse ni replegarse por completo.',
    },
    {
      title: 'Límites claros sin distancia fría',
      description:
        'El cuidado vincular no es fusión ni exigencia: incluye aprender a decir hasta acá y a respetar el propio ritmo y el del otro.',
    },
    {
      title: 'Sostén en procesos de recuperación',
      description:
        'En muchos consumos problemáticos el alivio se buscó donde no había refugio vincular. El bonding ayuda a reconstruir confianza real.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Qué es el Bonding Therapy en El Faro?',
      answer:
        'Es un espacio terapéutico orientado a las necesidades de apego, cercanía emocional y regulación afectiva. Se trabaja en un encuadre cuidado, gradual y respetuoso de los límites de cada participante.',
    },
    {
      question: '¿El trabajo implica exposición incómoda o contacto forzado?',
      answer:
        'Nunca. Toda propuesta parte del consentimiento explícito, la gradualidad y la lectura clínica del equipo terapéutico. Nadie es empujado a una situación para la que no está listo.',
    },
    {
      question: '¿Quiénes suelen beneficiarse con Bonding Therapy en Argentina?',
      answer:
        'Personas que atraviesan soledad emocional, vínculos dependientes o evitativos, duelos afectivos, desgaste familiar o procesos de recuperación de adicciones.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="bonding-mar-del-plata"
      titleTag="Bonding Therapy en Mar del Plata y Argentina | El Faro"
      metaDescription="Bonding Therapy en Mar del Plata, Argentina. Espacio terapéutico en El Faro para trabajar el apego, la cercanía emocional, los límites saludables y el sostén afectivo."
      serviceName="Bonding Therapy en Mar del Plata"
      serviceType="Bonding Therapy y psicoterapia vincular"
      breadcrumbParent={{
        name: 'Espacios terapéuticos',
        path: '/espacios-terapeuticos-mar-del-plata',
      }}
      heroImage={FASE5_IMAGES.bonding}
      heroObjectPosition="object-[62%_28%]"
      badgeText="Espacios terapéuticos · Bonding Therapy"
      h1="Bonding Therapy en Mar del Plata"
      hookSubtitle="Aprender a dejarse acompañar sin perder los propios límites."
      heroParagraphs={[
        'Muchas personas pasan años sosteniendo todo solas porque aprendieron que pedir ayuda duele, incomoda o no alcanza. Otras quedan atrapadas en vínculos donde la cercanía se confunde con desgaste.',
        'En El Faro ofrecemos espacios de Bonding Therapy en Mar del Plata con un encuadre cuidado, humano y gradual para revisar las formas de apego, legitimar la necesidad afectiva y reconstruir confianza.',
      ]}
      trackingPrefix="bonding"
      whatsappMessage="Hola, quisiera consultar por Bonding Therapy en El Faro Mar del Plata."
      faqs={faqs}
      faqTitle="Preguntas frecuentes sobre Bonding Therapy"
      relatedLinks={[
        {
          title: 'Espacios terapéuticos',
          desc: 'Todos los dispositivos grupales y experienciales',
          link: '/espacios-terapeuticos-mar-del-plata',
        },
        {
          title: 'Terapia de pareja',
          desc: 'Dinámicas vinculares y acuerdos en la pareja',
          link: '/terapia-pareja-mar-del-plata',
        },
        {
          title: 'Terapia grupal',
          desc: 'Grupos Origen y Grupos Marea',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Terapia familiar',
          desc: 'Abordaje sistémico de los vínculos familiares',
          link: '/terapia-familiar-mar-del-plata',
        },
      ]}
      closingTitle="Cuidar los vínculos también empieza por poder recibir apoyo."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Evaluamos en una primera entrevista si Bonding Therapy es el encuadre adecuado para este momento de tu proceso."
    >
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
              <HeartHandshake size={16} />
              Qué trabajamos en este espacio
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Cercanía emocional, apego y regulación
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Un abordaje sobrio y respetuoso del ritmo de cada persona, lejos de promesas mágicas o propuestas invasivas.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {ejes.map((item, idx) => (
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
    </Fase5PageLayout>
  );
}
