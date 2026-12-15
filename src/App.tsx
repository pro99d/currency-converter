import { Counter } from './components/Counter';
import { CurrencyConverter } from './components/CurrencyConverter';
import { languages, languageNames, useTranslation, type Language } from './i18n';

/** собирает шапку, счётчик и конвертер в одну карточку */
function App() {
  const { t, language, setLanguage } = useTranslation();

  // рендер
  return (
    <main className="app">
      <div className="content-layer">
        <section className="combined-card">
          {/* шапка */}
          <header className="card-header">
            <h1 className="card-title">{t.title}</h1>
            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              aria-label={t.languageLabel}
            >
              {languages.map((code) => (
                <option key={code} value={code} lang={code}>
                  {languageNames[code]}
                </option>
              ))}
            </select>
          </header>

          <Counter />
          <CurrencyConverter />

          {/* футер */}
          <footer className="card-footer">
            <p className="attribution">{t.exchangeRatesBy}</p>
          </footer>
        </section>
      </div>
    </main>
  );
}

export default App;
