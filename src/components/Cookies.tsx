import { motion } from 'framer-motion';
import { Head } from 'vite-react-ssg';

export default function Cookies() {
  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[820px] mx-auto font-sans">
      <Head>
        <title>Política de Cookies | El Faro Argentina</title>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="description" content="Política de cookies de El Faro Argentina. Información sobre el uso de cookies técnicas en el sitio web." />
      </Head>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F6F2EA] mb-10 tracking-tight">Política de cookies</h1>
        
        <div className="space-y-12 sm:space-y-14 text-[17px] sm:text-[18px] text-[#C8C4BB] font-light leading-[1.8]">
          
          <section>
            <p className="text-lg sm:text-xl text-[#DDD8CD] leading-relaxed font-light">
              Actualmente este sitio web no utiliza herramientas de analítica, medición de tráfico ni cookies publicitarias. A continuación, le explicamos qué tecnologías de almacenamiento existen en el sitio y cómo se gestionan.
            </p>
          </section>

          <section className="pt-10 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-medium text-[#E7E0D3] mb-5 uppercase tracking-wider">1. ¿Qué son las cookies y el almacenamiento local?</h2>
            <p>
              Las cookies y el almacenamiento local del navegador son mecanismos técnicos que los sitios web pueden emplear en su dispositivo (ordenador, tableta o teléfono móvil) para recordar preferencias técnicas o facilitar la navegación.
            </p>
          </section>

          <section className="pt-10 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-medium text-[#E7E0D3] mb-5 uppercase tracking-wider">2. ¿Qué tecnologías utiliza actualmente este sitio?</h2>
            <p className="mb-4">
              En la configuración actual de El Faro Argentina no se cargan scripts de analítica, publicidad comportamental, remarketing ni rastreo comercial de terceros:
            </p>
            <ul className="list-disc pl-6 space-y-4">
              <li>
                <strong className="font-medium text-[#F6F2EA]">Ausencia de analítica y cookies no esenciales:</strong> El sitio no activa herramientas de medición estadística ni instala cookies de seguimiento o publicidad.
              </li>
              <li>
                <strong className="font-medium text-[#F6F2EA]">Almacenamiento local técnico (localStorage):</strong> El código del sitio contempla únicamente la clave técnica <code className="text-[#D4AF37] font-mono text-sm">cookie_consent</code> para recordar una eventual preferencia de consentimiento sin recopilar datos personales ni historial de navegación; mientras no haya analítica activa, el aviso interactivo permanece desactivado.
              </li>
              <li>
                <strong className="font-medium text-[#F6F2EA]">Proveedores técnicos de entrega:</strong> La infraestructura de alojamiento (Vercel) y entrega de imágenes (Cloudinary) sirve los recursos estáticos del sitio web sin fines publicitarios propios del responsable.
              </li>
            </ul>
          </section>

          <section className="pt-10 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-medium text-[#E7E0D3] mb-5 uppercase tracking-wider">3. Gestión y desactivación de cookies</h2>
            <p className="mb-4">
              Usted puede permitir, bloquear o eliminar las cookies instaladas en su equipo mediante la configuración de las opciones del navegador instalado en su ordenador. A continuación, le ofrecemos enlaces a la información sobre cómo gestionar las cookies en los navegadores más comunes:
            </p>
            <ul className="list-disc pl-6 space-y-2.5">
              <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:text-[#F6F2EA] underline underline-offset-4 decoration-[#D4AF37]/50 hover:decoration-[#F6F2EA] transition-colors">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:text-[#F6F2EA] underline underline-offset-4 decoration-[#D4AF37]/50 hover:decoration-[#F6F2EA] transition-colors">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:text-[#F6F2EA] underline underline-offset-4 decoration-[#D4AF37]/50 hover:decoration-[#F6F2EA] transition-colors">Safari</a></li>
              <li><a href="https://support.microsoft.com/es-es/windows/eliminar-y-administrar-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank" rel="noopener noreferrer" className="text-[#D4AF37] hover:text-[#F6F2EA] underline underline-offset-4 decoration-[#D4AF37]/50 hover:decoration-[#F6F2EA] transition-colors">Microsoft Edge</a></li>
            </ul>
            <p className="mt-4">
              Tenga en cuenta que, si desactiva las cookies, es posible que algunas funcionalidades del sitio web no funcionen correctamente.
            </p>
          </section>

          <section className="pt-10 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-medium text-[#E7E0D3] mb-5 uppercase tracking-wider">4. Actualización de la política de cookies</h2>
            <p>
              Cualquier futura incorporación de herramientas de analítica o medición requerirá actualizar previamente esta Política de Cookies y habilitar el mecanismo de consentimiento correspondiente antes de su carga. Le recomendamos revisar esta política periódicamente para mantenerse informado sobre cualquier cambio.
            </p>
          </section>

        </div>
      </motion.div>
    </div>
  );
}
