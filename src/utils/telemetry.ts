/**
 * Utilidad de Telemetría para El Faro Argentina (desactivada por defecto).
 *
 * Mantiene la compatibilidad de llamadas en componentes sin enviar datos
 * a propiedades heredadas ni activar seguimiento antes de configurar una
 * propiedad exclusiva para Argentina y contar con consentimiento válido.
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export const ANALYTICS_CONFIG = {
  enabled: false,
  gtmId: '',
  ga4MeasurementId: '',
  market: 'AR' as const,
};

function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem('cookie_consent') === 'accepted';
  } catch {
    return false;
  }
}

function getSafePath(): string {
  if (typeof window === 'undefined') return '';
  return window.location.pathname;
}

/**
 * Empuja eventos al dataLayer únicamente cuando la analítica argentina
 * esté explícitamente habilitada y exista consentimiento válido.
 */
export function pushToDataLayer(eventData: Record<string, unknown>): void {
  if (!ANALYTICS_CONFIG.enabled || !hasAnalyticsConsent()) return;
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(eventData);
  }
}

/**
 * Registra el éxito de envío del formulario sin incluir datos personales ni texto libre.
 */
export function trackFormSubmitSuccess(formName: string = 'contact_form'): void {
  pushToDataLayer({
    event: 'form_submit_success',
    form_name: formName,
    page_path: getSafePath(),
    market: ANALYTICS_CONFIG.market,
  });
}

/**
 * Registra el clic hacia WhatsApp sin transmitir URLs ni números personales.
 */
export function trackWhatsAppClick(location: string, _linkUrl?: string): void {
  pushToDataLayer({
    event: 'click_whatsapp',
    location,
    page_path: getSafePath(),
    market: ANALYTICS_CONFIG.market,
  });
}

/**
 * Registra el clic en un CTA interno sin parámetros sensibles.
 */
export function trackCtaClick(
  location: string,
  ctaText: string,
  destination: string
): void {
  pushToDataLayer({
    event: 'click_cta',
    location,
    cta_text: ctaText,
    destination,
    page_path: getSafePath(),
    market: ANALYTICS_CONFIG.market,
  });
}

/**
 * Registra el clic en un enlace telefónico sin transmitir el número en eventos.
 */
export function trackPhoneClick(location: string, _phoneNumber?: string): void {
  pushToDataLayer({
    event: 'click_phone',
    location,
    page_path: getSafePath(),
    market: ANALYTICS_CONFIG.market,
  });
}

/**
 * Registra el clic en un enlace de correo sin transmitir la dirección en eventos.
 */
export function trackEmailClick(location: string, _emailAddress?: string): void {
  pushToDataLayer({
    event: 'click_email',
    location,
    page_path: getSafePath(),
    market: ANALYTICS_CONFIG.market,
  });
}
