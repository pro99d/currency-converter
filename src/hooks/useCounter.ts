import { useEffect, useState } from 'react';

function getRandomValue(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// хранит число и функции inc/dec/rnd/reset
export function useCounter(
  initialValue: number,
  randomMin = -50,
  randomMax = 50,
) {
  const [value, setValue] = useState(initialValue);

  // начальное число, после первого рендера
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const inc = () => setValue((v) => v + 1);
  const dec = () => setValue((v) => v - 1);
  const rnd = () => setValue((v) => v + getRandomValue(randomMin, randomMax));
  const reset = () => setValue(initialValue);

  return { value, inc, dec, rnd, reset };
}
