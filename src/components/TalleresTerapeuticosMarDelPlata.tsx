import { motion } from 'framer-motion';
import { PenTool } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import { FASE5_IMAGES } from '../data/fase5Images';
import { fadeUp, staggerContainer, viewportConfig } from '../utils/animations';
import { FAQ } from '../types';

export default function TalleresTerapeuticosMarDelPlata() {
  const ejes = [
    {
      title: 'Escritura y palabra propia',
      description:
        'Escribir sin exigencia literaria permite ordenar pensamientos confusos, nombrar duelos y recuperar una voz propia cuando todo parece ruido.',
    },
    {
      title: 'Voz, cuerpo y presencia',
      description:
        'Trabajamos la respiración, la escucha y el registro corporal para habitar el cuerpo con menos tensión y mayor disponibilidad emocional.',
    },
    {
      title: 'Memoria e identidad',
      description:
        'Explorar la propia historia más allá del síntoma o del problema permite rearmar proyectos personales, vínculos y sentido cotidiano.',
    },
    {
      title: 'Creación compartida en grupo reducido',
      description:
        'Cuadernos, lectura en voz alta, materiales expresivos y diálogo sereno en un ambiente cálido, cuidado y confidencial.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Necesito experiencia previa en escritura o arte para participar?',
      answer:
        'No. Los talleres expresivos y terapéuticos de El Faro no buscan resultados artísticos ni evaluaciones estéticas: utilizan la palabra, la voz y los materiales creativos como herramientas de elaboración emocional.',
    },
    {
      question: '¿Cómo se integran con la terapia individual o grupal?',
      answer:
        'Pueden realizarse como complemento de un proceso clínico en curso o como puerta de entrada más amable para quienes necesitan un espacio expresivo contenido.',
    },
    {
      question: '¿Dónde se dictan los talleres terapéuticos en Mar del Plata?',
      answer:
        'En nuestra sede de Garay 2073, Mar del Plata, con grupos reducidos y entrevista previa de orientación.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="talleres-terapeuticos-mar-del-plata"
      titleTag="Talleres terapéuticos y expresivos en Mar del Plata | El Faro"
      metaDescription="Talleres terapéuticos y expresivos en Mar del Plata en El Faro. Escritura, voz, cuerpo, memoria e identidad como caminos de acompañamiento emocional."
      serviceName="Talleres terapéuticos y expresivos en Mar del Plata"
      serviceType="Talleres terapéuticos y expresivos"
      breadcrumbParent={{
        name: 'Espacios terapéuticos',
        path: '/espacios-terapeuticos-mar-del-plata',
      }}
      heroImage={FASE5_IMAGES.talleresExpresivos}
      heroObjectPosition="object-[65%_42%]"
      badgeText="Espacios terapéuticos · Talleres expresivos"
      h1="Talleres terapéuticos y expresivos en Mar del Plata"
      hookSubtitle="Escritura, voz, cuerpo, memoria e identidad para elaborar lo que cuesta decir."
      heroParagraphs={[
        'No todo lo que duele o busca salida entra en una conversación convencional. A veces hace falta un cuaderno, una voz compartida o un gesto creativo para empezar a ordenar la experiencia.',
        'En los talleres expresivos de El Faro en Mar del Plata trabajamos en grupos reducidos con escritura, palabra, cuerpo y memoria en un clima cálido, concreto y sin juicios.',
      ]}
      trackingPrefix="talleres"
      whatsappMessage="Hola, quisiera consultar por los talleres terapéuticos y expresivos en El Faro Mar del Plata."
      faqs={faqs}
      faqTitle="Preguntas frecuentes sobre talleres terapéuticos"
      relatedLinks={[
        {
          title: 'Espacios terapéuticos',
          desc: 'Panorama general de grupos y dispositivos',
          link: '/espacios-terapeuticos-mar-del-plata',
        },
        {
          title: 'Psicodrama',
          desc: 'Escena terapéutica y expresión emocional',
          link: '/psicodrama-mar-del-plata',
        },
        {
          title: 'Terapia grupal',
          desc: 'Grupos Origen y Grupos Marea',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Lecturas del Faro',
          desc: 'Textos clínicos y reflexión sobre vínculos',
          link: '/lecturas',
        },
      ]}
      closingTitle="Un espacio concreto para volver a escucharte."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Consultanos para conocer los próximos horarios de talleres expresivos."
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
              <PenTool size={16} />
              Dimensiones del taller
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Escritura, voz, cuerpo, memoria e identidad
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Cinco puertas de entrada simples y profundas para transformar la experiencia cotidiana en elaboración personal.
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
