export const WHATSAPP_NUMBER = '971507521425';
export const TELEGRAM_USERNAME = 'bennyfx';
export const INSTAGRAM_URL = 'https://www.instagram.com/kingbennyfx?bqrl=bzIyaWoxdzk3bzBx';
export const INSTAGRAM_USERNAME = 'kingbennyfx';
export const TIKTOK_URL = 'https://www.tiktok.com/@bennyfx';

/**
 * Attempts to open a native app URI directly, falling back to the web URL
 * if the user is on a device without the native app installed.
 */
export function openAppOrFallback(appUrl: string, fallbackUrl: string) {
  let didBlur = false;
  const onBlur = () => {
    didBlur = true;
  };
  window.addEventListener('blur', onBlur, { once: true });

  window.location.href = appUrl;

  window.setTimeout(() => {
    window.removeEventListener('blur', onBlur);
    if (!didBlur && !document.hidden) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
  }, 650);
}

export function openWhatsAppApp(message?: string) {
  const text = message ? `&text=${encodeURIComponent(message)}` : '';
  const appUrl = `whatsapp://send?phone=${WHATSAPP_NUMBER}${text}`;
  const webUrl = `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  openAppOrFallback(appUrl, webUrl);
}

export function openTelegramApp(message?: string) {
  const text = message ? `&text=${encodeURIComponent(message)}` : '';
  const appUrl = `tg://resolve?domain=${TELEGRAM_USERNAME}${text}`;
  const webUrl = `https://t.me/${TELEGRAM_USERNAME}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
  openAppOrFallback(appUrl, webUrl);
}

export function openInstagramApp() {
  openAppOrFallback(`instagram://user?username=${INSTAGRAM_USERNAME}`, INSTAGRAM_URL);
}

export function openTikTokApp() {
  openAppOrFallback(`tiktok://user/@bennyfx`, TIKTOK_URL);
}
