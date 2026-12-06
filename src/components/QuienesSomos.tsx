import { ShieldCheck, Coffee, PhoneCall, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Head } from 'vite-react-ssg';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/telemetry';
import JsonLd from './JsonLd';
import { SITE_URL } from '../config/site';

export default function QuienesSomos() {
  const team = [
    { 
      name: 'Alejandro García', 
      level: 1,
      role: 'Psicología Social',
      area: 'Intervención psicosocial, desarrollo humano y adicciones.',
      location: (
        <>
          MIFARO / ELFARO
          <span className="block mt-1">Valencia / Mar del Plata</span>
        </>
      ), 
      quote: '"Más de 30 años acompañando procesos vinculados a las adicciones y al malestar emocional. Formación en Italia, Francia y Países Bajos."', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830091/mifaro/file_000000009108720a82938bdcbe45a897_2_LswM4gxq.jpg', 
      imagePosition: 'object-top',
      isNexo: true,
      size: 'w-56 h-56 md:w-64 md:h-64'
    },
    { 
      name: 'Dra. Amparo Pons Ferrer', 
      level: 1,
      role: 'Coordinación interinstitucional',
      area: 'Intervención psicosocial y articulación profesional',
      location: 'Barcelona', 
      quote: (
        <>
          «Donde reina el amor, no hay voluntad de poder; y donde predomina el poder, falta el amor.»
          <span className="block mt-2 text-[10px] opacity-80 not-italic tracking-widest uppercase">- C. G. Jung</span>
        </>
      ), 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830180/mifaro/Psicologa_Barcelona_zXv7TrzN.png', 
      imagePosition: 'object-center',
      isNexo: true,
      size: 'w-56 h-56 md:w-64 md:h-64'
    },
    { 
      name: 'Dr. Alejandro Loreti', 
      level: 2,
      role: 'Médico', 
      area: 'Medicina General y de Familia',
      location: 'EL FARO ARGENTINA', 
      quote: '«Donde existe una necesidad nace un derecho.»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830130/mifaro/Alejandro_Loreti_g0QPcLgL.png', 
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Arantza Gómez Badiola', 
      level: 2,
      role: 'Psicóloga', 
      area: 'Psicoterapia y salud mental',
      location: 'Mi Faro - Madrid', 
      quote: '«La alegría que no depende de que ocurra algo especial, sino de reconocer lo especial que es que todo esté ocurriendo.»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830093/mifaro/Arantza_NMC80RXt.jpg', 
      imagePosition: 'object-top',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Sere Casañ Guzmán', 
      level: 2,
      role: 'Psicóloga', 
      area: 'Intervención con adultos y psicología social',
      location: 'VALENCIA', 
      quote: 'Graduada en Psicología por la Universitat de València, con especialización en Psicología social', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830056/mifaro/Psicologa_valencia_25MfjL0B.jpg', 
      imagePosition: 'object-center',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Marta Pinillos Arpón', 
      level: 2,
      role: 'Psicóloga', 
      area: 'Psicoterapia y acompañamiento',
      location: 'MI FARO · BARCELONA', 
      quote: '«La curiosa paradoja es que cuando me acepto tal como soy, entonces puedo cambiar.» - Rogers', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830118/mifaro/Psicologa-de-barcelona_ZnsqGQM4.png', 
      imagePosition: 'object-center',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Julia Valla', 
      level: 3,
      role: 'Psicóloga', 
      area: 'Psicoterapia y orientación psicológica',
      location: 'Madrid · MI FARO', 
      quote: '«Acompañar la apuesta por el deseo propio a través de una escucha que no juzga, sino que aloja»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830084/mifaro/Julia_Psicologa_sanitaria_HxbVpLSq.jpg', 
      imagePosition: 'object-center',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Lorena Gandara', 
      level: 3,
      role: 'Dirección Terapéutica', 
      area: 'Lic. en Psicología',
      location: 'EL FARO ARGENTINA', 
      quote: '«Cuida tu presente porque en él vivirás toda tu vida.»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830163/mifaro/Lorena_Gandara_sX5vV2nb.jpg', 
      imagePosition: 'object-center',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Marcelo Kloberdanz', 
      level: 3,
      role: 'Psicólogo Social', 
      area: 'Intervención grupal y comunitaria',
      location: 'EL FARO ARGENTINA', 
      quote: '«En tiempos de incertidumbre y desesperanza, aprender a caminar con otro puede volverse imprescindible.»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830166/mifaro/Marcelo_k_tCPhmXt3.jpg', 
      imagePosition: '[object-position:60%_25%]',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
    { 
      name: 'Florencia Cazenave', 
      level: 3,
      role: 'Psicóloga Social', 
      area: 'Acompañamiento y procesos subjetivos',
      location: 'EL FARO ARGENTINA', 
      quote: '«Pedir ayuda no te hace débil, te devuelve la posibilidad de elegir.»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830123/mifaro/Flor_bw1Z51NQ.jpg', 
      imagePosition: 'object-center',
      size: 'w-44 h-44 md:w-52 md:h-52'
    },
    { 
      name: 'Sabrina Belén Braggio', 
      level: 3,
      role: 'Trabajadora Social', 
      area: 'Compromiso social y escucha profesional',
      location: 'ARGENTINA / MAR DEL PLATA', 
      quote: '«Acompañando procesos desde el compromiso social y la escucha profesional.»', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830058/mifaro/Trabajadora-social_281RHgkh.jpg', 
      imagePosition: 'object-center',
      size: 'w-44 h-44 md:w-52 md:h-52'
    },
    { 
      name: 'Ana Sosa', 
      level: 3,
      role: 'Lic. en Psicología', 
      area: 'Intervenciones familiares e individuales',
      location: 'Mar del Plata / Argentina', 
      quote: '', 
      img: 'https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830127/mifaro/Psicologo-Mar-del-Plata_fbDW2Xz3.jpg', 
      imagePosition: 'object-center',
      size: 'w-48 h-48 md:w-56 md:h-56'
    },
  ];

  const renderTeamMember = (person: any, index: number) => (
    <div 
      key={index}
      className="flex flex-col items-center text-center px-4 w-full sm:w-[270px] lg:w-[280px]"
    >
      <div className={`${person.size} rounded-full overflow-hidden mb-6 shadow-lg shadow-black/25 border-4 border-[#6F7C63]/35 bg-[#1B231C] group relative transition-transform duration-500 hover:scale-[1.03]`}>
        <img 
          src={person.img} 
          alt={person.name} 
          className={`w-full h-full object-cover contrast-[0.98] saturate-[0.94] transition-all duration-700 group-hover:scale-105 ${person.imagePosition || ''}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#141915]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <div className="max-w-[280px]">
        <h3 className={`${person.isNexo ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'} font-serif text-[#F6F2EA] mb-1 leading-tight`}>
          {person.name}
        </h3>
        <p className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-[#C2A675] mb-1 leading-tight">
          {person.role}
        </p>
        {person.area && (
          <p className="text-[10px] md:text-[11px] font-medium tracking-wide text-[#EAE4D7]/85 mb-2 leading-tight">
            {person.area}
          </p>
        )}
        {person.location && (
          <p className="text-[9px] md:text-[10px] text-[#C8C4BA]/75 tracking-widest uppercase mb-4">
            {person.location}
          </p>
        )}
        {person.quote && (
          <div className="text-[#C8C4BA] font-light italic text-[11px] leading-relaxed mt-4 border-t border-[#6F7C63]/25 pt-4">
            {person.quote}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-[#141915] min-h-screen text-[#C8C4BA]">
      <Head>
        <title>Quiénes lo hacemos | El Faro Argentina</title>
        <meta name="description" content="Conocé al equipo y la red profesional de El Faro Argentina. Más de 30 años de trabajo en salud mental, adicciones, vínculos y familias." />
        <link rel="canonical" href={`${SITE_URL}/quienes-lo-hacemos`} />
        <meta property="og:title" content="Quiénes lo hacemos | El Faro Argentina" />
        <meta property="og:description" content="Conocé al equipo y la red profesional de El Faro Argentina. Más de 30 años de trabajo en salud mental, adicciones, vínculos y familias." />
        <meta property="og:image" content="https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830091/mifaro/file_000000009108720a82938bdcbe45a897_2_LswM4gxq.jpg" />
        <meta property="og:url" content={`${SITE_URL}/quienes-lo-hacemos`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Quiénes lo hacemos | El Faro Argentina" />
        <meta name="twitter:description" content="Conocé al equipo y la red profesional de El Faro Argentina. Más de 30 años de trabajo en salud mental, adicciones, vínculos y familias." />
        <meta name="twitter:image" content="https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830091/mifaro/file_000000009108720a82938bdcbe45a897_2_LswM4gxq.jpg" />
      </Head>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "Quiénes lo hacemos · El Faro Argentina",
        "description": "Equipo interdisciplinario y red profesional de El Faro Argentina en salud mental, adicciones y vínculos.",
        "url": `${SITE_URL}/quienes-lo-hacemos`,
        "mainEntity": {
          "@type": "Organization",
          "name": "El Faro Argentina",
          "legalName": "Asociación Civil Arco Baleno",
          "taxID": "30-68558066-3",
          "url": `${SITE_URL}/`
        }
      }} />

      {/* Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-44 lg:pb-28 overflow-hidden lg:flex lg:items-center lg:min-h-[82vh] isolate bg-[#141915] border-b border-white/10">
        {/* Fondo con imagen integrada */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <img 
            src="https://res.cloudinary.com/dwv5ehc6e/image/upload/f_auto,q_auto/v1779830062/mifaro/Quienes-somos_4y3SZLG2.jpg" 
            alt="" 
            className="w-full h-full object-cover opacity-40 blur-[1px] scale-[1.02] filter contrast-[1.02]"
            referrerPolicy="no-referrer"
          />
          {/* Overlays gradientes suaves hacia tono verde oliva oscuro */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#141915] via-[#141915]/88 to-[#141915]/35" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#181E19] to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 text-[#C2A675] font-medium tracking-wide uppercase text-xs sm:text-sm mb-6 bg-[#1B231C]/90 border border-[#6F7C63]/35 px-4 py-2 rounded-full">
              <ShieldCheck size={16} aria-hidden="true" />
              Quienes hacen posible este camino
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#F6F2EA] mb-6 sm:mb-8 leading-tight">
              Lo hacemos <span className="italic text-[#C2A675]">posible</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-[#EAE4D7] mb-6 sm:mb-8">
              Equipo interdisciplinar con trayectoria entre España y Argentina
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-[#EAE4D7] font-light leading-relaxed mb-6 sm:mb-8">
              El Faro se sostiene en un equipo interdisciplinar y en una red de trayectorias profesionales que articulan experiencia, criterio y acompañamiento entre España y Argentina.
            </p>
            <p className="text-base sm:text-lg text-[#C8C4BA] font-light leading-relaxed max-w-3xl mb-8 sm:mb-10">
              Nuestro proyecto se nutre de la escucha, del intercambio y del pensamiento compartido. Las reuniones conjuntas permiten que el trabajo se enriquezca a través del diálogo entre equipos, la circulación de experiencias y la puesta en común de recursos profesionales. De ese intercambio entre profesionales del ámbito psicológico, médico y social nace una forma de acompañar que integra distintas miradas, trayectorias y experiencias en el trabajo con personas, familias y vínculos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 sm:mb-10 w-full sm:w-auto">
              <Link
                to="/contacto"
                className="bg-[#C2A675] text-[#141915] px-6 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-[#D0B788] transition-colors inline-flex items-center justify-center gap-2 shadow-md w-full sm:w-auto text-center"
              >
                Solicitar orientación
              </Link>
              <Link
                to="/contacto"
                className="bg-[#181E19]/90 backdrop-blur-sm text-[#F6F2EA] border border-white/25 px-6 py-3.5 sm:px-8 sm:py-4 rounded-full text-sm font-medium tracking-wide uppercase hover:bg-white/10 transition-colors inline-flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto text-center"
              >
                <Coffee size={16} aria-hidden="true" />
                Tomar un café y charlar
              </Link>
            </div>

            <div>
              <a 
                href="tel:+542234921953" 
                onClick={() => trackPhoneClick('quienes_lo_hacemos', '+542234921953')}
                className="inline-flex items-center gap-3 text-[#F6F2EA] hover:text-[#C2A675] transition-colors group"
              >
                <PhoneCall size={20} className="text-[#C2A675] group-hover:scale-110 transition-transform" aria-hidden="true" />
                <span className="text-base sm:text-lg md:text-xl font-medium tracking-wider">+54 223 4921953</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Red Orgánica de Equipo */}
      <section className="py-16 lg:py-24 bg-[#181E19] border-b border-white/10">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden lg:overflow-visible">
          {/* Líneas sutiles de conexión de fondo (Constelación) */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block opacity-20">
            <svg width="100%" height="100%" viewBox="0 0 1200 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M 150 150 L 450 250 L 750 100 L 1050 250" 
                stroke="#C2A675" strokeWidth="0.6" strokeDasharray="4 4" 
              />
              <path 
                d="M 250 450 L 550 550 L 850 400 L 1050 550" 
                stroke="#C2A675" strokeWidth="0.6" strokeDasharray="4 4" 
              />
              <path 
                d="M 150 850 L 450 950 L 750 800 L 1050 950" 
                stroke="#C2A675" strokeWidth="0.6" strokeDasharray="4 4" 
              />
              <path 
                d="M 450 250 L 550 550 M 750 100 L 850 400 M 550 550 L 450 950 M 850 400 L 750 800" 
                stroke="#C2A675" strokeWidth="0.6" strokeDasharray="4 4" 
              />
            </svg>
          </div>

          <div className="relative z-10 space-y-20 lg:space-y-28">
            {/* Nivel 1: Fundadores */}
            <div className="flex flex-wrap justify-center gap-12 md:gap-20 lg:gap-28">
              {team.filter(p => p.level === 1).map((person, index) => renderTeamMember(person, index))}
            </div>

            {/* Nivel 2: Equipo Intermedio (centrado sin huecos en cualquier ancho) */}
            <div className="flex flex-wrap justify-center gap-10 lg:gap-12 max-w-6xl mx-auto">
              {team.filter(p => p.level === 2).map((person, index) => renderTeamMember(person, index))}
            </div>

            {/* Nivel 3: Resto del Equipo (centrado sin huecos en cualquier ancho) */}
            <div className="flex flex-wrap justify-center gap-10 lg:gap-14 max-w-5xl mx-auto">
              {team.filter(p => p.level === 3).map((person, index) => renderTeamMember(person, index))}
            </div>
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center bg-[#141915] border-b border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="w-12 h-px bg-[#C2A675]/60 mx-auto mb-10" />
          <p className="text-2xl md:text-3xl font-serif text-[#F6F2EA] leading-relaxed">
            Y junto a ellos, <span className="italic text-[#C2A675]">una red más amplia de colegas, colaboradores y personas</span> que acompañan la continuidad cotidiana del proyecto.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            <Link to="/historia" className="text-[#C2A675] hover:underline font-medium">Nuestra historia</Link>
            <Link to="/contacto" className="text-[#C2A675] hover:underline font-medium">Contacto</Link>
            <a
              href="https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('quienes_lo_hacemos', 'https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro.')}
              className="text-[#C2A675] hover:underline font-medium"
            >
              WhatsApp
            </a>
          </div>
          <div className="w-12 h-px bg-[#C2A675]/60 mx-auto mt-10" />
          <p className="text-[10px] md:text-xs text-[#C8C4BA]/60 font-light max-w-2xl mx-auto leading-relaxed mt-14">
            * El Faro cuenta con profesionales del ámbito de la salud mental, la medicina, la intervención social y el acompañamiento terapéutico. Las titulaciones, habilitaciones y datos profesionales correspondientes se encuentran disponibles para consulta cuando sea necesario. La participación de cada profesional se enmarca en su país, titulación y ámbito de actuación.
          </p>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-[#181E19] text-[#F6F2EA] overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-[#F6F2EA]">Ahora que nos conoces... ¿hablamos?</h2>
          <p className="text-xl text-[#C8C4BA] font-light leading-relaxed mb-12">
            El primer paso no tiene que ser una decisión grande. <br className="hidden sm:inline" />Puede ser simplemente escribirnos.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center gap-3 bg-[#C2A675] text-[#141915] px-10 py-5 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-[#D0B788] transition-all shadow-lg w-full sm:w-auto text-center group"
            >
              Escríbenos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <a 
              href="https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro." 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => trackWhatsAppClick('quienes_lo_hacemos_cta', 'https://wa.me/5492235923790?text=Hola,%20quisiera%20hacer%20una%20consulta%20en%20El%20Faro.')}
              className="inline-flex items-center justify-center gap-3 bg-[#141915] text-[#F6F2EA] border border-white/25 px-10 py-5 rounded-full text-sm font-medium tracking-widest uppercase hover:bg-white/10 transition-all font-sans shadow-sm w-full sm:w-auto text-center"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
