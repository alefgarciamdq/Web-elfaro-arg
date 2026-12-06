import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SHOW_COOKIE_BANNER = false;

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!SHOW_COOKIE_BANNER) return;
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('cookie_consent', 'accepted');
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem('cookie_consent', 'rejected');
    setVisible(false);
  };

  if (!SHOW_COOKIE_BANNER || !visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] bg-faro-bg-alt border-t border-faro-olive/40 text-faro-ink px-6 py-5 shadow-2xl">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
        <p className="text-sm font-light text-faro-ink/90 leading-relaxed">
          Utilizamos almacenamiento técnico necesario para recordar tu preferencia. No hay analítica ni publicidad activa.{' '}
          <Link to="/cookies" className="underline hover:text-faro-gold transition-colors">
            Más información sobre cookies
          </Link>
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={reject}
            className="px-5 py-2 rounded-full border border-faro-olive/50 text-faro-ink/80 text-xs tracking-wide uppercase hover:border-faro-gold transition-colors"
          >
            Rechazar
          </button>
          <button
            onClick={accept}
            className="px-5 py-2 rounded-full bg-faro-gold text-faro-bg font-medium text-xs tracking-wide uppercase hover:bg-faro-gold/90 transition-colors"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
