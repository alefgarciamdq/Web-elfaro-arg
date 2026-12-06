import { HeartHandshake } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import { FASE5_IMAGES } from '../data/fase5Images';
import { FAQ } from '../types';

export default function BondingMarDelPlata() {
  const ejes = [
    {
      title: 'La necesidad humana de vínculo y cercanía',
      description:
        'Daniel Casriel observó que muchas defensas y consumos aparecen cuando una persona aprende a desconfiar del contacto afectivo. Por ejemplo, sostener todo en silencio por miedo a ser una carga o a quedar expuesto.',
    },
    {
      title: 'Desarmar la coraza sin perder seguridad',
      description:
        'En lugar de exigir vulnerabilidad de golpe, el trabajo grupal avanza de forma gradual: notar dónde el cuerpo se tensiona cuando alguien se acerca y qué pasa al permitir una escucha o un sostén respetuoso.',
    },
    {
      title: 'Regulación emocional en el encuentro real',
      description:
        'Aprender a expresar tristeza, enojo o necesidad de apoyo sin desbordarse ni retirarse detrás de una distancia fría.',
    },
    {
      title: 'Límites claros y sostén en recuperación',
      description:
        'En procesos vinculados a adicciones o vínculos dependientes, el Bonding Therapy (Bonding Psychotherapy) ayuda a diferenciar cercanía sana de fusión o exigencia, construyendo límites respetuosos.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Cuál es el origen del Bonding Therapy (Bonding Psychotherapy)?',
      answer:
        'El método fue desarrollado por el psiquiatra y psicoanalista estadounidense Daniel Casriel entre mediados de los años sesenta y comienzos de los ochenta (inicialmente bajo el nombre New Identity Process y posteriormente como Bonding Therapy y Bonding Psychotherapy). Parte de reconocer la necesidad humana básica de vínculo, apego y cercanía emocional segura.',
    },
    {
      question: '¿El trabajo implica exposición incómoda o contacto forzado?',
      answer:
        'Nunca. Toda propuesta parte del consentimiento explícito, la gradualidad y la lectura clínica del equipo terapéutico. Nadie es empujado a una situación para la que no está listo.',
    },
    {
      question: '¿Quiénes suelen beneficiarse con Bonding Therapy en Argentina?',
      answer:
        'Personas que atraviesan soledad emocional, dificultad para pedir ayuda, vínculos dependientes o evitativos, duelos afectivos o procesos de recuperación de adicciones.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="bonding-mar-del-plata"
      titleTag="Bonding Therapy en Mar del Plata y Argentina | El Faro"
      metaDescription="Bonding Therapy (Bonding Psychotherapy) en Mar del Plata, Argentina. Espacio terapéutico en El Faro basado en Daniel Casriel para trabajar apego, cercanía emocional y límites."
      serviceName="Bonding Therapy en Mar del Plata"
      serviceType="Bonding Therapy y Bonding Psychotherapy"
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
        'En El Faro ofrecemos espacios de Bonding Therapy (también conocido internacionalmente como Bonding Psychotherapy), un abordaje grupal originado en la obra del psiquiatra Daniel Casriel para trabajar las necesidades básicas de vínculo, la regulación afectiva y el contacto emocional cuidado.',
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
          desc: 'Grupos Origen, Grupos Marea y Aquí y ahora',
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
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-4">
              <HeartHandshake size={16} aria-hidden="true" />
              Origen en Daniel Casriel y trabajo clínico
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Cercanía emocional, apego y regulación
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Desarrollado por Daniel Casriel a partir de su trabajo clínico con psicoterapia de grupo y comunidades terapéuticas, el Bonding Therapy (Bonding Psychotherapy) integra la expresión emocional con la experiencia de vínculo seguro y respetuoso del ritmo de cada persona.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ejes.map((item, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-[#141915] border border-white/10 hover:border-[#6F7C63]/40 transition-colors"
              >
                <h3 className="text-xl font-serif text-[#F6F2EA] mb-3">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#C8C4BA] font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Fase5PageLayout>
  );
}
