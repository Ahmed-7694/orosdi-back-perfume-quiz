import {
  DEFAULT_PERFUME_CATALOG,
  DEFAULT_STORE_SETTINGS,
} from '../config/fragranceConfig';
import { AppConfigState } from '../types/fragrance';

const STORAGE_KEY = 'orosdi_back_perfume_quiz_config_v1';

export function getDefaultConfig(): AppConfigState {
  return {
    metaPixelId: DEFAULT_STORE_SETTINGS.metaPixelId,
    whatsappNumber: DEFAULT_STORE_SETTINGS.whatsappNumber,
    storeUrl: DEFAULT_STORE_SETTINGS.storeUrl,
    catalog: DEFAULT_PERFUME_CATALOG.map((item) => ({ ...item })),
  };
}

export function loadAppConfig(): AppConfigState {
  const defaults = getDefaultConfig();
  if (typeof window === 'undefined') return defaults;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const parsed = JSON.parse(raw) as Partial<AppConfigState>;
    const catalog =
      Array.isArray(parsed.catalog) && parsed.catalog.length > 0
        ? parsed.catalog
        : defaults.catalog;

    return {
      metaPixelId:
        typeof parsed.metaPixelId === 'string'
          ? parsed.metaPixelId.trim()
          : defaults.metaPixelId,
      whatsappNumber:
        typeof parsed.whatsappNumber === 'string' && parsed.whatsappNumber.trim()
          ? parsed.whatsappNumber.trim()
          : defaults.whatsappNumber,
      storeUrl:
        typeof parsed.storeUrl === 'string' && parsed.storeUrl.trim()
          ? parsed.storeUrl.trim()
          : defaults.storeUrl,
      catalog,
    };
  } catch {
    return defaults;
  }
}

export function saveAppConfig(config: AppConfigState): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return true;
  } catch {
    return false;
  }
}

export function resetAppConfig(): AppConfigState {
  const defaults = getDefaultConfig();
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
  }
  return defaults;
}
