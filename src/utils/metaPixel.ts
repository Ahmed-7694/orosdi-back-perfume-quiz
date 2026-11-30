declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
    __orosdiPixelInitializedId?: string;
  }
}

const STANDARD_EVENTS = new Set([
  'PageView',
  'ViewContent',
  'Lead',
  'Contact',
  'InitiateCheckout',
  'AddToCart',
]);

export function sanitizePixelId(rawId: string): string {
  return rawId.replace(/[^\d]/g, '').trim();
}

export function initMetaPixel(rawPixelId: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const pixelId = sanitizePixelId(rawPixelId);
  if (!pixelId || pixelId.length < 8) {
    return false;
  }

  try {
    if (!window.fbq) {
      const fbqFn = function (...args: unknown[]) {
        if (fbqFn.callMethod) {
          fbqFn.callMethod(...args);
        } else {
          fbqFn.queue = fbqFn.queue || [];
          fbqFn.queue.push(args);
        }
      } as NonNullable<Window['fbq']>;

      fbqFn.push = fbqFn;
      fbqFn.loaded = true;
      fbqFn.version = '2.0';
      fbqFn.queue = [];
      window.fbq = fbqFn;
      window._fbq = fbqFn;

      const existingScript = document.getElementById('orosdi-meta-pixel-script');
      if (!existingScript) {
        const script = document.createElement('script');
        script.id = 'orosdi-meta-pixel-script';
        script.async = true;
        script.src = 'https://connect.facebook.net/en_US/fbevents.js';
        document.head.appendChild(script);
      }
    }

    if (window.__orosdiPixelInitializedId !== pixelId) {
      window.fbq('init', pixelId);
      window.fbq('track', 'PageView');
      window.__orosdiPixelInitializedId = pixelId;
    }

    return true;
  } catch {
    return false;
  }
}

export function trackPixelEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  try {
    if (!window.fbq || !window.__orosdiPixelInitializedId) {
      return;
    }
    const method = STANDARD_EVENTS.has(eventName) ? 'track' : 'trackCustom';
    if (params) {
      window.fbq(method, eventName, params);
    } else {
      window.fbq(method, eventName);
    }
  } catch {
    // Fail silently if blocked by browser privacy extensions
  }
}
