import { useEffect, useState } from 'react';

// ответ апи frankfurter
type RateResponse = {
  date: string;
  base: string;
  quote: string;
  rate: number;
};

// грузит курс пары валют, -> rate/isLoading/hasError
export function useExchangeRate(baseCurrency: string, targetCurrency: string) {
  const [rate, setRate] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // если валюты одинаковые, курс 1
    if (baseCurrency === targetCurrency) {
      setRate(1);
      setIsLoading(false);
      setHasError(false);
      return;
    }

    const controller = new AbortController();

    async function loadRate() {
      try {
        setIsLoading(true);
        setHasError(false);

        const res = await fetch(
          `https://api.frankfurter.dev/v2/rate/${baseCurrency}/${targetCurrency}`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error('rate request failed');

        const data: RateResponse = await res.json();
        // console.log('курс', data.rate);
        setRate(data.rate);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setHasError(true);
        setRate(null);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    console.debug('загрузка курса', baseCurrency, targetCurrency);
    loadRate();

    return () => controller.abort();
  }, [baseCurrency, targetCurrency]);

  return { rate, isLoading, hasError };
}
