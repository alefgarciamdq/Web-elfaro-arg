import { ShieldCheck } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import AmbientPhotoSection from './AmbientPhotoSection';
import { FASE5_IMAGES } from '../data/fase5Images';
import { FAQ } from '../types';

export default function EspaciosTerapeuticosMarDelPlata() {
  const principios = [
    {
      title: 'Complemento real de la psicoterapia individual',
      description:
        'Mientras la psicoterapia individual ofrece un encuadre uno a uno, los espacios grupales y experienciales permiten explorar los vínculos, las emociones y los roles en relación directa con otros.',
    },
    {
      title: 'Continuidad entre los espacios cotidianos y la profundización',
      description:
        'En El Faro articulamos grupos de continuidad, encuentros mensuales de profundización y talleres expresivos junto a los tratamientos ambulatorios para adicciones en Mar del Plata.',
    },
    {
      title: 'Tradición clínica y encuadre cuidado',
      description:
        'Trabajamos con dispositivos respaldados por la clínica grupal, el psicodrama de Jacob Levy Moreno y el Bonding Therapy (Bonding Psychotherapy) originado en la obra de Daniel Casriel.',
    },
    {
      title: 'Entrevista previa de orientación en Garay 2073',
      description:
        'Antes de incorporarte a cualquier grupo o taller realizamos una entrevista inicial para escuchar tu situación y evaluar qué espacio terapéutico acompaña mejor tu momento.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Qué diferencia hay entre la psicoterapia individual y estos espacios terapéuticos?',
      answer:
        'La psicoterapia individual se centra en el proceso personal uno a uno con un profesional. Los espacios terapéuticos grupales y experienciales —terapia grupal, psicodrama, Bonding Therapy y talleres— suman la resonancia con pares, la escena y el trabajo vincular en el presente.',
    },
    {
      question: '¿Tengo que estar en tratamiento por adicciones para participar?',
      answer:
        'No necesariamente. Muchas personas llegan por crisis vitales, ansiedad, duelos o dificultades vinculares, y otras integran estos espacios dentro de un tratamiento ambulatorio para adicciones en Mar del Plata.',
    },
    {
      question: '¿Cómo funcionan los Grupos Origen y los Grupos Marea?',
      answer:
        'Grupos Origen son espacios grupales de continuidad para profundizar en el proceso personal, explorar la propia historia y reconocer patrones emocionales y vinculares. Grupos Marea se realizan aproximadamente una vez al mes como profundización a partir de una propuesta experiencial compartida cuyos temas luego continúan trabajándose en los espacios cotidianos.',
    },
    {
      question: '¿Dónde se realizan y cómo se ingresa?',
      answer:
        'Funcionan de manera presencial en Garay 2073, Mar del Plata. El ingreso se coordina siempre mediante una primera entrevista de orientación.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="espacios-terapeuticos-mar-del-plata"
      titleTag="Espacios terapéuticos en Mar del Plata | Grupos y talleres | El Faro"
      metaDescription="Espacios terapéuticos en Mar del Plata: terapia grupal, psicodrama, Bonding Therapy y talleres en El Faro. Acompañamiento emocional y adicciones."
      serviceName="Espacios terapéuticos en Mar del Plata"
      serviceType="Espacios terapéuticos grupales y experienciales"
      heroImage={FASE5_IMAGES.espacios}
      heroObjectPosition="object-[72%_25%]"
      badgeText="Abordaje grupal y experiencial · Mar del Plata"
      h1="Espacios terapéuticos en Mar del Plata"
      hookSubtitle="Cuando pensar a solas ya no alcanza, el encuentro cuidado abre otra salida."
      heroParagraphs={[
        'Hay momentos en los que entender qué nos pasa no basta para destrabarlo. Repetimos respuestas conocidas, cargamos con el desgaste en silencio o sentimos que la palabra sola da vueltas en el mismo lugar.',
        'En El Faro diseñamos espacios terapéuticos en Mar del Plata —terapia grupal, psicodrama, Bonding Therapy (Bonding Psychotherapy) y talleres expresivos— donde el vínculo, el presente compartido y la experiencia habilitan movimientos reales.',
        'Acompañamos procesos de salud mental, crisis vinculares y tratamientos ambulatorios para adicciones desde un encuadre humano, cercano y sin internación.',
      ]}
      trackingPrefix="espacios"
      whatsappMessage="Hola, quisiera consultar por los espacios terapéuticos en El Faro Mar del Plata."
      faqs={faqs}
      faqTitle="Preguntas frecuentes sobre espacios terapéuticos"
      relatedLinks={[
        {
          title: 'Terapia grupal',
          desc: 'Grupos Origen, Grupos Marea y Aquí y ahora',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Psicodrama',
          desc: 'Escena, roles y registro emocional (J. L. Moreno)',
          link: '/psicodrama-mar-del-plata',
        },
        {
          title: 'Bonding Therapy',
          desc: 'Bonding Psychotherapy, apego y cercanía (D. Casriel)',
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
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-4">
              <ShieldCheck size={16} aria-hidden="true" />
              Por qué trabajar en espacios compartidos
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              No todo se resuelve en soledad
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Desde 1993 en Mar del Plata sostenemos dispositivos donde el encuentro con otros funciona como espejo, sostén y ensayo seguro de nuevas formas de estar en la propia vida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principios.map((item, idx) => (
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

      {/* BANDAS AMBIENTALES INTEGRADAS PARA CADA ESPACIO */}
      <AmbientPhotoSection
        image={FASE5_IMAGES.terapiaGrupal}
        eyebrow="Espacio 01 · Grupos terapéuticos"
        title="Terapia grupal: Grupos Origen y Grupos Marea"
        paragraphs={[
          'Grupos Origen son espacios grupales de continuidad que permiten profundizar en el proceso personal, explorar la propia historia y reconocer patrones emocionales y vinculares.',
          'Se articulan con Grupos Marea, espacios de profundización terapéutica que se desarrollan aproximadamente una vez al mes a partir de una propuesta experiencial compartida cuyos temas luego continúan trabajándose en los demás espacios cotidianos.',
        ]}
        ctaLabel="Conocer terapia grupal"
        ctaTo="/terapia-grupal-mar-del-plata"
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_30%]"
      />

      <AmbientPhotoSection
        image={FASE5_IMAGES.psicodrama}
        eyebrow="Espacio 02 · Escena y acción"
        title="Psicodrama en Mar del Plata"
        paragraphs={[
          'A partir del método creado por Jacob Levy Moreno, llevar una situación a escena permite ver qué lugar ocupamos en un conflicto y ensayar respuestas distintas.',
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
        title="Bonding Therapy (Bonding Psychotherapy)"
        paragraphs={[
          'Basado en el desarrollo de Daniel Casriel sobre la necesidad humana básica de vínculo y cercanía segura, este espacio aborda el apego y la regulación afectiva.',
          'Trabajamos sobre el miedo a la intimidad, las defensas que aíslan y la construcción de límites claros sin perder cercanía.',
        ]}
        ctaLabel="Conocer Bonding Therapy"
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
          'La escritura, la voz, el cuerpo, la memoria y la identidad abren canales concretos de elaboración cuando la conversación habitual queda corta.',
          'Talleres pensados para recuperar ritmo propio y capacidad de expresión junto a otros.',
        ]}
        ctaLabel="Conocer talleres terapéuticos"
        ctaTo="/talleres-terapeuticos-mar-del-plata"
        bgTone="secondary"
        align="right"
        objectPosition="object-[40%_45%]"
      />

      <AmbientPhotoSection
        image={FASE5_IMAGES.aquiYAhora}
        eyebrow="Presencia relacional"
        title="Aquí y ahora"
        paragraphs={[
          'El espacio de Aquí y ahora está centrado en las experiencias, emociones y relaciones que emergen en el presente del proceso terapéutico.',
          'Observar lo que sucede mientras estamos en vínculo permite registrar reacciones automáticas y abrir respuestas más conscientes.',
        ]}
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_25%]"
        decorative={false}
      />
    </Fase5PageLayout>
  );
}
