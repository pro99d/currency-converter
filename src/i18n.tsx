import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

// типы
export type CurrencyCode =
  | 'RUB'
  | 'BYN'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'PLN'
  | 'UAH'
  | 'JPY';

type TranslationKeys = {
  title: string;
  counter: string;
  converter: string;
  amount: string;
  fromCurrency: string;
  toCurrency: string;
  loading: string;
  loadingRate: string;
  inc: string;
  dec: string;
  rnd: string;
  reset: string;
  initialError: string;
  rateError: string;
  languageLabel: string;
  languageName: string;
  exchangeRatesBy: string;
  currencies: Record<CurrencyCode, string>;
};

// словари: новая запись здесь автоматически появляется в переключателе
const translations = {
  ru: {
    title: 'Счётчик и конвертер валют',
    counter: 'Счётчик',
    converter: 'Конвертер валют',
    amount: 'Сумма',
    fromCurrency: 'Из валюты',
    toCurrency: 'В валюту',
    loading: 'Загрузка...',
    loadingRate: 'Загрузка курса...',
    inc: 'Увеличить',
    dec: 'Уменьшить',
    rnd: 'Случайное',
    reset: 'Сбросить',
    initialError: 'Не удалось загрузить случайное число. Используется значение 0.',
    rateError: 'Не удалось загрузить текущий курс.',
    languageLabel: 'Язык',
    languageName: 'Русский',
    exchangeRatesBy: 'Курсы валют предоставлены api.frankfurter.dev',
    currencies: {
      RUB: 'Российский рубль',
      BYN: 'Белорусский рубль',
      USD: 'Доллар США',
      EUR: 'Евро',
      GBP: 'Фунт стерлингов',
      PLN: 'Польский злотый',
      UAH: 'Украинская гривна',
      JPY: 'Японская иена',
    },
  },

  be: {
    title: 'Лічыльнік і канвертар валют',
    counter: 'Лічыльнік',
    converter: 'Канвертар валют',
    amount: 'Сума',
    fromCurrency: 'З валюты',
    toCurrency: 'У валюту',
    loading: 'Ідзе загрузка…',
    loadingRate: 'Атрыманне курса…',
    inc: 'Павялічыць',
    dec: 'Паменшыць',
    rnd: 'Выпадковае',
    reset: 'Скінуць',
    initialError: 'Не ўдалося загрузіць выпадковы лік. Выкарыстоўваецца значэнне 0.',
    rateError: 'Не ўдалося загрузіць бягучы курс.',
    languageLabel: 'Мова',
    languageName: 'Беларуская',
    exchangeRatesBy: 'Курсы валют прадастаўлены api.frankfurter.dev',
    currencies: {
      RUB: 'Расійскі рубель',
      BYN: 'Беларускі рубель',
      USD: 'Долар ЗША',
      EUR: 'Еўра',
      GBP: 'Фунт стэрлінгаў',
      PLN: 'Польскі злоты',
      UAH: 'Украінская грыўня',
      JPY: 'Японская ена',
    },
  },
} satisfies Record<string, TranslationKeys>;

// язык и список языков выводятся из словарей, а не задаются вручную
export type Language = keyof typeof translations;

export const languages = Object.keys(translations) as Language[];

export const languageNames = Object.fromEntries(
  languages.map((code) => [code, translations[code].languageName]),
) as Record<Language, string>;

// контекст
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: TranslationKeys;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'app-language';

/** читает сохранённый язык, если он ещё есть в словарях */
function getInitialLanguage(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  return languages.includes(saved as Language) ? (saved as Language) : languages[0];
}

/** хранит язык и отдаёт переводы всем компонентам */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
    console.debug('язык:', language);
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

/** возвращает переводы и текущий язык */
export function useTranslation(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useTranslation должен использоваться внутри LanguageProvider');
  }

  return context;
}
