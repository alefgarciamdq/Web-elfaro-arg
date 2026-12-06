import { PenTool } from 'lucide-react';
import Fase5PageLayout from './Fase5PageLayout';
import { FASE5_IMAGES } from '../data/fase5Images';
import { FAQ } from '../types';

export default function TalleresTerapeuticosMarDelPlata() {
  const dimensiones = [
    {
      title: 'Escritura',
      description:
        'Anotar en un cuaderno sin exigencia literaria permite ordenar pensamientos confusos, poner en papel lo que cuesta decir en voz alta y revisar la propia experiencia con distancia serena.',
    },
    {
      title: 'Voz',
      description:
        'Leer un fragmento propio o nombrar una emoción frente a un grupo reducido devuelve peso y legitimidad a la palabra cuando uno viene callando hace tiempo.',
    },
    {
      title: 'Cuerpo',
      description:
        'Prestar atención a la respiración, la postura y los gestos cotidianos ayuda a detectar la tensión acumulada y a habitar el presente con mayor calma.',
    },
    {
      title: 'Memoria',
      description:
        'Recuperar escenas significativas, objetos o relatos personales permite integrar duelos y etapas vividas sin quedar atrapado en la repetición.',
    },
    {
      title: 'Identidad',
      description:
        'Mirarse más allá de un diagnóstico, un consumo o una crisis abre espacio para reconocer recursos propios y proyectar cómo querés vivir tu cotidiano.',
    },
  ];

  const faqs: FAQ[] = [
    {
      question: '¿Necesito experiencia previa en escritura o arte para participar?',
      answer:
        'No. Los talleres expresivos y terapéuticos de El Faro no buscan resultados artísticos ni evaluaciones estéticas: utilizan la escritura, la voz, el cuerpo, la memoria y la identidad como herramientas de elaboración emocional.',
    },
    {
      question: '¿Cómo se integran con la psicoterapia individual o la terapia grupal?',
      answer:
        'Pueden realizarse como complemento de un proceso clínico en curso —individual o en grupos— o como un primer espacio contenido para quienes necesitan empezar a expresarse con otros.',
    },
    {
      question: '¿Dónde se realizan los talleres terapéuticos en Mar del Plata?',
      answer:
        'En nuestra sede de Garay 2073, Mar del Plata, en grupos reducidos y con entrevista previa de orientación.',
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
        'No todo lo que duele o busca salida entra en una conversación convencional. A veces hace falta un cuaderno, una voz compartida o un gesto expresivo para empezar a ordenar lo que uno viene cargando.',
        'En los talleres expresivos y terapéuticos de El Faro en Mar del Plata trabajamos en grupos reducidos con cinco dimensiones concretas —escritura, voz, cuerpo, memoria e identidad— en un clima cálido y sin juicios.',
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
          desc: 'Escena terapéutica y expresión en acción',
          link: '/psicodrama-mar-del-plata',
        },
        {
          title: 'Terapia grupal',
          desc: 'Grupos Origen, Grupos Marea y Aquí y ahora',
          link: '/terapia-grupal-mar-del-plata',
        },
        {
          title: 'Lecturas del Faro',
          desc: 'Textos clínicos y reflexión sobre vínculos',
          link: '/lecturas',
        },
      ]}
      closingTitle="Un espacio concreto para volver a escucharte."
      closingText="Atención presencial en Garay 2073, Mar del Plata. Consultanos en una primera entrevista para conocer qué espacio expresivo acompaña mejor tu momento."
    >
      <section className="py-24 bg-[#181E19] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-[#C2A675] text-xs font-semibold tracking-widest uppercase mb-4">
              <PenTool size={16} aria-hidden="true" />
              Cinco dimensiones del taller
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F6F2EA] mb-4">
              Escritura, voz, cuerpo, memoria e identidad
            </h2>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed">
              Cinco puertas de entrada simples y profundas para transformar la experiencia cotidiana en elaboración personal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dimensiones.map((item, idx) => (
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
