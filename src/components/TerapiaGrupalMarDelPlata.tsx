import { Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Fase5PageLayout from './Fase5PageLayout';
import AmbientPhotoSection from './AmbientPhotoSection';
import { FASE5_IMAGES } from '../data/fase5Images';
import { FAQ } from '../types';

export default function TerapiaGrupalMarDelPlata() {
  const pilaresOrigen = [
    {
      title: 'Espacios grupales de continuidad',
      description:
        'Grupos Origen sostiene una continuidad semanal que permite profundizar en el proceso personal sin empezar de cero en cada encuentro.',
    },
    {
      title: 'Explorar la propia historia en vínculo',
      description:
        'Al escuchar y ser escuchado, aparecen conexiones entre la historia personal y las dificultades actuales en la familia, la pareja o el trabajo.',
    },
    {
      title: 'Reconocer patrones emocionales y vinculares',
      description:
        'El grupo vuelve visibles reacciones repetitivas —como callar, aislarse o responder con urgencia— y habilita modos más cuidados de relacionarse.',
    },
    {
      title: 'Articulación con psicoterapia individual y adicciones',
      description:
        'Puede integrarse con la psicoterapia individual o con los tratamientos ambulatorios para adicciones en Mar del Plata, sosteniendo la vida cotidiana sin internación.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Qué diferencia hay entre la terapia grupal y la psicoterapia individual?',
      answer:
        'La psicoterapia individual ofrece un espacio privado uno a uno para elaborar temas personales a tu propio ritmo. La terapia grupal aporta el intercambio con pares, la escucha compartida y la posibilidad de observar y transformar patrones vinculares en relación directa con otras personas.',
    },
    {
      question: '¿Qué son Grupos Origen y Grupos Marea?',
      answer:
        'Grupos Origen son espacios grupales de continuidad que permiten profundizar en el proceso personal, explorar la propia historia y reconocer patrones emocionales y vinculares. Grupos Marea son espacios de profundización terapéutica que se desarrollan aproximadamente una vez al mes, donde todos trabajan simultáneamente a partir de una propuesta experiencial compartida cuyos temas continúan trabajándose en los espacios terapéuticos cotidianos.',
    },
    {
      question: '¿Qué significa el espacio «Aquí y ahora»?',
      answer:
        'Es un espacio centrado en las experiencias, emociones y relaciones que emergen en el presente del proceso terapéutico, prestando atención a lo que ocurre en el encuentro actual.',
    },
    {
      question: '¿Cómo ingreso a un grupo terapéutico en Mar del Plata?',
      answer:
        'Siempre a través de una entrevista previa de orientación individual en nuestra sede de Garay 2073, donde evaluamos juntos el momento y el grupo adecuado.',
    },
  ];

  return (
    <Fase5PageLayout
      slug="terapia-grupal-mar-del-plata"
      titleTag="Terapia grupal en Mar del Plata | Grupos Origen y Grupos Marea | El Faro"
      metaDescription="Terapia grupal en Mar del Plata en El Faro. Grupos Origen de continuidad, Grupos Marea de profundización mensual y Aquí y ahora."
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
        'A diferencia de la psicoterapia individual —que ofrece un espacio íntimo uno a uno—, la terapia grupal pone en juego la escucha entre pares y el espejo vincular en tiempo real.',
        'En los grupos terapéuticos de El Faro en Mar del Plata trabajamos en continuidad mediante Grupos Origen, profundizamos mensualmente en Grupos Marea y atendemos lo que emerge en el Aquí y ahora.',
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
          title: 'Psicoterapia individual',
          desc: 'Atención psicológica uno a uno en Mar del Plata',
          link: '/psicologo-mar-del-plata',
        },
        {
          title: 'Psicodrama',
          desc: 'Escena terapéutica y expresión en grupo',
          link: '/psicodrama-mar-del-plata',
        },
        {
          title: 'Bonding Therapy',
          desc: 'Bonding Psychotherapy, apego y regulación afectiva',
          link: '/bonding-mar-del-plata',
        },
      ]}
      closingTitle="No tenés que atravesar esto en silencio."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Coordinamos una entrevista inicial para evaluar si un grupo terapéutico —o combinarlo con psicoterapia individual— acompaña mejor tu momento."
    >
      {/* SECCIÓN GRUPOS ORIGEN */}
      <section className="py-24 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-4">
              <Users size={16} aria-hidden="true" />
              Grupos Origen
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Continuidad para explorar la historia y los patrones vinculares
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Grupos Origen son espacios grupales de continuidad que permiten profundizar en el proceso personal, explorar la propia historia y reconocer patrones emocionales y vinculares. Si todavía dudás entre empezar en grupo o en consulta individual, podés conocer también nuestro espacio de{' '}
              <Link to="/psicologo-mar-del-plata" className="text-[#C2A675] underline underline-offset-4 hover:text-[#F6F2EA]">
                psicoterapia individual en Mar del Plata
              </Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pilaresOrigen.map((item, idx) => (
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

      {/* SECCIÓN GRUPOS MAREA */}
      <AmbientPhotoSection
        image={FASE5_IMAGES.gruposMarea}
        eyebrow="Grupos Marea"
        title="Profundización terapéutica a partir de una propuesta experiencial compartida"
        paragraphs={[
          'Grupos Marea son espacios de profundización terapéutica que se desarrollan aproximadamente una vez al mes.',
          'Todos los participantes trabajan simultáneamente a partir de una propuesta experiencial compartida que funciona como disparador de temas personales. Estos temas continúan trabajándose luego en los demás espacios terapéuticos cotidianos, dando continuidad real al proceso.',
        ]}
        bgTone="primary"
        align="left"
        objectPosition="object-[62%_35%]"
        decorative={false}
      />

      {/* SECCIÓN AQUÍ Y AHORA */}
      <AmbientPhotoSection
        image={FASE5_IMAGES.aquiYAhora}
        eyebrow="Aquí y ahora"
        title="Lo que emerge en el presente del proceso terapéutico"
        paragraphs={[
          'El espacio de Aquí y ahora está centrado en las experiencias, emociones y relaciones que emergen en el presente del proceso terapéutico.',
          'Más allá de analizar solo lo ocurrido afuera o en el pasado, prestar atención a lo que se activa en el encuentro actual ayuda a reconocer cómo nos vinculamos hoy y qué nuevas respuestas podemos ensayar.',
        ]}
        bgTone="secondary"
        align="right"
        objectPosition="object-[55%_25%]"
        decorative={false}
      />
    </Fase5PageLayout>
  );
}
