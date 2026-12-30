'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useSyncExternalStore,
} from 'react';
import { dictionaries, type Dictionary, type Locale } from '@/lib/i18n';

const STORAGE_KEY = 'portfolio-locale';
const LOCALE_EVENT = 'portfolio-locale-change';

const hydratedIds = new Set<string>();

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function subscribeLocale(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'km' ? 'km' : 'en';
  } catch {
    return 'en';
  }
}

function getServerLocaleSnapshot(): Locale {
  return 'en';
}

function useIsHydrated(): boolean {
  const id = useId();

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (!hydratedIds.has(id)) {
        hydratedIds.add(id);
        queueMicrotask(onStoreChange);
      }
      return () => {
        hydratedIds.delete(id);
      };
    },
    [id],
  );

  const getSnapshot = useCallback(() => hydratedIds.has(id), [id]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const storedLocale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const isHydrated = useIsHydrated();
  const locale: Locale = isHydrated ? storedLocale : 'en';

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'en' ? 'km' : 'en');
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: dictionaries[locale],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  const isHydrated = useIsHydrated();
  if (!isHydrated) {
    return {
      ...context,
      locale: 'en' as Locale,
      t: dictionaries.en,
    };
  }
  return context;
}
