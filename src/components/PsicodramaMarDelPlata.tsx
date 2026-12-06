import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import AmbientPhotoSection from './AmbientPhotoSection';
import { FASE5_IMAGES } from '../data/fase5Images';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';

export default function PsicodramaMarDelPlata() {
  const momentos = [
    {
      title: 'Del relato repetido a la escena concreta',
      description:
        'Muchas veces podemos explicar durante meses por qué algo nos duele, pero seguimos reaccionando igual. Llevar la situación a escena permite ver qué lugar ocupamos y qué queda sin decir.',
    },
    {
      title: 'Inversión de roles y comprensión empática',
      description:
        'Mirar una escena desde el lugar del otro —sin perder el propio— destraba conflictos familiares, de pareja o laborales que parecían cerrados.',
    },
    {
      title: 'Ensayo seguro de nuevas respuestas',
      description:
        'En el espacio terapéutico se puede probar decir que no, pedir ayuda o sostener una conversación difícil antes de afrontarla afuera.',
    },
    {
      title: 'Integración con terapia individual o grupal',
      description:
        'El psicodrama se articula con procesos clínicos en curso, tanto en acompañamiento emocional general como en recuperación de adicciones.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Hace falta saber actuar para hacer psicodrama?',
      answer:
        'No. El psicodrama no es teatro ni actuación artística: es un método psicoterapéutico serio donde se representan situaciones reales o internas de tu vida para comprenderlas y transformarlas en un espacio cuidado.',
    },
    {
      question: '¿Qué problemáticas se trabajan en psicodrama en Mar del Plata?',
      answer:
        'Conflictos vinculares y familiares, dificultad para poner límites, duelos, ansiedad, bloqueos emocionales, escenas ligadas a consumos problemáticos y patrones que se repiten.',
    },
    {
      question: '¿El psicodrama reemplaza la terapia individual?',
      answer:
        'Puede funcionar como espacio principal o complementario. En la primera entrevista evaluamos cómo se integra mejor con tu proceso actual.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="psicodrama-mar-del-plata"
      titleTag="Psicodrama en Mar del Plata | Psicoterapia de acción | El Faro"
      metaDescription="Psicodrama en Mar del Plata en El Faro. Psicoterapia centrada en la escena, el vínculo y el registro emocional para destrabar conflictos y patrones repetitivos."
      serviceName="Psicodrama en Mar del Plata"
      serviceType="Psicodrama y psicoterapia de acción"
      breadcrumbParent={{
        name: 'Espacios terapéuticos',
        path: '/espacios-terapeuticos-mar-del-plata',
      }}
      heroImage={FASE5_IMAGES.psicodrama}
      heroObjectPosition="object-[68%_28%]"
      badgeText="Espacios terapéuticos · Psicodrama"
      h1="Psicodrama en Mar del Plata"
      hookSubtitle="Lo que no alcanza a decirse con explicaciones puede mostrarse en escena."
      heroParagraphs={[
        'Hay situaciones que conocemos de memoria pero seguimos repitiendo. Sabemos qué deberíamos decir o hacer, pero en el momento concreto el cuerpo se cierra o responde por costumbre.',
        'En el espacio de psicodrama de El Faro en Mar del Plata trabajamos desde la escena terapéutica: poner afuera un diálogo, una duda o un vínculo para mirarlo con otra perspectiva y abrir respuestas nuevas.',
      ]}
      trackingPrefix="psicodrama"
      whatsappMessage="Hola, quisiera consultar por el espacio de psicodrama en El Faro Mar del Plata."
      faqs={faqs}
      faqTitle="Preguntas frecuentes sobre psicodrama"
      relatedLinks={[
        {
          title: 'Espacios terapéuticos',
          desc: 'Panorama completo de dispositivos en Mar del Plata',
          link: '/espacios-terapeuticos-mar-del-plata',
        },
        {
          title: 'Terapia grupal',
          desc: 'Grupos Origen y Grupos Marea',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Bonding Therapy',
          desc: 'Trabajo vincular, apego y regulación emocional',
          link: '/bonding-mar-del-plata',
        },
        {
          title: 'Psicología en Mar del Plata',
          desc: 'Atención clínica individual y orientación',
          link: '/psicologo-mar-del-plata',
        },
      ]}
      closingTitle="Darle lugar a lo que todavía no encontró forma."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Coordinamos una primera entrevista para conocer tu consulta y evaluar el encuadre adecuado."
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
              <Sparkles size={16} />
              Cómo trabaja la escena terapéutica
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Pensar, sentir y ensayar en el mismo lugar
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Sin artificios teatrales ni sobreexposición. Cada escena se construye a la medida de lo que la persona o el grupo necesita explorar.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {momentos.map((item, idx) => (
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

      <AmbientPhotoSection
        image={FASE5_IMAGES.aquiYAhora}
        eyebrow="Aquí y ahora"
        title="Registrar la emoción antes de que la escena se vuelva automática"
        paragraphs={[
          'En psicodrama, el "aquí y ahora" no es una consigna abstracta: es notar el nudo en la garganta, el cambio de postura o el alivio cuando por fin se dice algo verdadero.',
          'Ese registro corporal es lo que permite que el aprendizaje trascienda la sesión.',
        ]}
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_25%]"
      />
    </Fase5PageLayout>
  );
}
