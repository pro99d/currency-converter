import { useState, type ChangeEvent } from 'react';
import { useTranslation, type CurrencyCode } from '../i18n';
import { useExchangeRate } from '../hooks/useExchangeRate';

const currencies: CurrencyCode[] = [
  'RUB',
  'BYN',
  'USD',
  'EUR',
  'GBP',
  'PLN',
  'UAH',
  'JPY',
];

export function CurrencyConverter() {
  const { t } = useTranslation();

  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('USD');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('EUR');
  const [amount, setAmount] = useState('1');

  const { rate, isLoading, hasError } = useExchangeRate(fromCurrency, toCurrency);

  const numericAmount = Number(amount);
  const isValidAmount =
    amount !== '' && !Number.isNaN(numericAmount) && numericAmount >= 0;
  const result = isValidAmount && rate !== null ? numericAmount * rate : null;

  // фильтр на float
  function handleAmountChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    if (/^\d*[.,]?\d*$/.test(value)) {
      setAmount(value.replace(',', '.'));
    }
  }

  // рендер
  return (
    <section className="card">
      <h2>{t.converter}</h2>

      <div className="form-row">
        <label htmlFor="amount">{t.amount}</label>
        <input
          id="amount"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={handleAmountChange}
          placeholder="1.00"
        />
      </div>

      <div className="form-row">
        <label htmlFor="fromCurrency">{t.fromCurrency}</label>
        <select
          id="fromCurrency"
          value={fromCurrency}
          onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
        >
          {currencies.map((code) => (
            <option key={code} value={code}>
              {code} — {t.currencies[code]}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="toCurrency">{t.toCurrency}</label>
        <select
          id="toCurrency"
          value={toCurrency}
          onChange={(e) => setToCurrency(e.target.value as CurrencyCode)}
        >
          {currencies.map((code) => (
            <option key={code} value={code}>
              {code} — {t.currencies[code]}
            </option>
          ))}
        </select>
      </div>

      <div className="conversion-result" aria-live="polite">
        {isLoading && <p className="loading">{t.loadingRate}</p>}

        {!isLoading && hasError && <p className="error">{t.rateError}</p>}

        {!isLoading && !hasError && result !== null && (
          <>
            <p className="result-number">
              {amount} {fromCurrency} =
            </p>
            <p className="result-number highlight">
              {result.toFixed(2)} {toCurrency}
            </p>
            {rate !== null && (
              <p className="rate">
                1 {fromCurrency} = {rate.toFixed(6)} {toCurrency}
              </p>
            )}
            <p className="currency-names">
              {t.currencies[fromCurrency]} → {t.currencies[toCurrency]}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
