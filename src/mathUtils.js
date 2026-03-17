/**
 * Універсальна функція мемоізації (Замикання)
 * @param {Function} fn
 * @returns {Function}
 */
export const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};

/**
 * 1. Число Фібоначчі (Рекурсія)
 */
export const fibonacci = (n) => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
};

// Мемоізована версія Фібоначчі
export const fibMemo = memoize(function(n) {
  if (n <= 1) return n;
  return fibMemo(n - 1) + fibMemo(n - 2);
});

/**
 * 2. Факторіал (Рекурсія)
 */
export const factorial = (n) => {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
};

/**
 * 3. Перевірка простого числа
 */
export const isPrime = (n) => {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
};

/**
 * 4. Генерація діапазону
 */
export const range = (start, end, step = 1) => {
  const result = [];
  for (let i = start; i <= end; i += step) {
    result.push(i);
  }
  return result;
};

/**
 * 5. Clamp (Обмеження значення)
 */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
