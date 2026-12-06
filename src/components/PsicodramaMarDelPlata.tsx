import { Sparkles } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import AmbientPhotoSection from './AmbientPhotoSection';
import { FASE5_IMAGES } from '../data/fase5Images';
import { FAQ } from '../types';

export default function PsicodramaMarDelPlata() {
  const momentos = [
    {
      title: 'Del relato repetido a la escena concreta',
      description:
        'Muchas veces podemos explicar durante meses por qué una discusión familiar se repite, pero en el momento concreto reaccionamos igual. Representar esa escena en el grupo permite ver qué lugar ocupa cada uno y qué queda sin decir.',
    },
    {
      title: 'Inversión de roles y comprensión empática',
      description:
        'Con la guía del terapeuta, quien protagoniza la escena puede pasar al lugar de la otra persona —por ejemplo, un hijo, una pareja o una parte exigente de sí mismo— para comprender cómo se siente desde el otro lado.',
    },
    {
      title: 'Técnicas de «el doble» y «el espejo»',
      description:
        'Un compañero puede acompañar detrás expresando en voz alta la emoción que cuesta poner en palabras (el doble), o mostrar desde afuera la escena para que el protagonista pueda mirarse con distancia (el espejo).',
    },
    {
      title: 'Ensayo cuidado de respuestas nuevas',
      description:
        'Antes de afrontar una charla difícil o sostener un límite en la vida cotidiana, la escena terapéutica ofrece un lugar protegido para probar decir que no, pedir ayuda o cambiar una respuesta automática.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Cuál es el origen del psicodrama?',
      answer:
        'El psicodrama fue creado por el médico y psiquiatra Jacob Levy Moreno en la primera mitad del siglo XX. Moreno propuso ampliar la psicoterapia más allá de la sola palabra, integrando la acción, el cuerpo, los roles y la escena grupal.',
    },
    {
      question: '¿Hace falta saber actuar para hacer psicodrama?',
      answer:
        'No. El psicodrama no es teatro ni actuación artística: es un método psicoterapéutico serio donde se representan situaciones reales o internas de tu vida para comprenderlas y transformarlas en un espacio cuidado.',
    },
    {
      question: '¿Qué problemáticas se trabajan en psicodrama en Mar del Plata?',
      answer:
        'Conflictos vinculares y familiares, dificultad para poner límites, duelos, bloqueos emocionales, escenas ligadas a consumos problemáticos y patrones que se repiten.',
    },
    {
      question: '¿El psicodrama reemplaza la psicoterapia individual?',
      answer:
        'Puede funcionar como espacio complementario dentro de un proceso individual o grupal. En la primera entrevista evaluamos cómo se integra mejor con tu momento actual.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="psicodrama-mar-del-plata"
      titleTag="Psicodrama en Mar del Plata | Psicoterapia de acción | El Faro"
      metaDescription="Psicodrama en Mar del Plata en El Faro. Método creado por Jacob Levy Moreno centrado en la escena, los roles y el registro emocional para destrabar conflictos."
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
        'En el espacio de psicodrama de El Faro en Mar del Plata —inspirado en el método psicoterapéutico creado por Jacob Levy Moreno— trabajamos desde la escena y los roles: poner afuera un diálogo pendiente, una duda o un vínculo para mirarlo con otra perspectiva y abrir respuestas nuevas.',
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
          desc: 'Grupos Origen, Grupos Marea y Aquí y ahora',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Bonding Therapy',
          desc: 'Bonding Psychotherapy, apego y regulación emocional',
          link: '/bonding-mar-del-plata',
        },
        {
          title: 'Psicoterapia individual',
          desc: 'Atención clínica uno a uno y orientación',
          link: '/psicologo-mar-del-plata',
        },
      ]}
      closingTitle="Darle lugar a lo que todavía no encontró forma."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Coordinamos una primera entrevista para conocer tu consulta y evaluar el encuadre adecuado."
    >
      {/* ORIGEN Y METODOLOGÍA */}
      <section className="py-24 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-4">
              <Sparkles size={16} aria-hidden="true" />
              Origen en Jacob Levy Moreno y práctica clínica
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Pensar, sentir y ensayar en el mismo lugar
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Creado por el psiquiatra Jacob Levy Moreno en la primera mitad del siglo XX, el psicodrama parte de una observación sencilla: la espontaneidad se bloquea cuando quedamos atrapados en roles rígidos. Sin artificios teatrales ni sobreexposición, cada escena se construye a la medida de lo que la persona necesita explorar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {momentos.map((item, idx) => (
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

      <AmbientPhotoSection
        image={FASE5_IMAGES.aquiYAhora}
        eyebrow="Aquí y ahora"
        title="Experiencias, emociones y relaciones en el presente"
        paragraphs={[
          'En psicodrama, el Aquí y ahora es el espacio centrado en las experiencias, emociones y relaciones que emergen en el presente del proceso terapéutico.',
          'Notar el cambio de postura, la voz que se quiebra o el alivio cuando por fin se dice algo verdadero permite que el aprendizaje trascienda la sesión.',
        ]}
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_25%]"
        decorative={false}
      />
    </Fase5PageLayout>
  );
}
