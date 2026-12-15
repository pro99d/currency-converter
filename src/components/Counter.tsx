import { useEffect, useState } from 'react';
import { useCounter } from '../hooks/useCounter';
import { useTranslation } from '../i18n';

const RANDOM_ORG_URL =
  'https://www.random.org/integers/?num=1&min=-50&max=50&col=1&base=10&format=plain&rnd=new';

//счётчик
export function Counter() {
  const [initialValue, setInitialValue] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { value, inc, dec, rnd, reset } = useCounter(initialValue);
  const { t } = useTranslation();

  useEffect(() => {
    const controller = new AbortController();

    async function loadRandomValue() {
      try {
        setIsLoading(true);
        setHasError(false);

        const res = await fetch(RANDOM_ORG_URL, { signal: controller.signal });
        if (!res.ok) throw new Error('random request failed');

        const num = Number((await res.text()).trim());
        if (!Number.isInteger(num)) throw new Error('bad api value');

        // console.log('начальное число', num);
        setInitialValue(num);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setHasError(true);
        setInitialValue(0);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    console.debug('загрузка начального числа');
    loadRandomValue();
    return () => controller.abort();
  }, []);

  // рендер
  return (
    <section className="card">
      <h2>{t.counter}</h2>

      <div className="counter-value" aria-live="polite" aria-busy={isLoading}>
        {isLoading ? t.loading : value}
      </div>

      {hasError && <p className="error">{t.initialError}</p>}

      <div className="button-group">
        <button type="button" onClick={inc} disabled={isLoading}>{t.inc}</button>
        <button type="button" onClick={dec} disabled={isLoading}>{t.dec}</button>
        <button type="button" onClick={rnd} disabled={isLoading}>{t.rnd}</button>
        <button type="button" onClick={reset} disabled={isLoading}>{t.reset}</button>
      </div>
    </section>
  );
}
