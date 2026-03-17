import * as math from './src/mathUtils.js';

console.log("--- ПРАКТИЧНА РОБОТА 4: ФУНКЦІЇ ---");

// Порівняння швидкості
const n = 35;

console.time("Fibonacci (звичайний)");
math.fibonacci(n);
console.timeEnd("Fibonacci (звичайний)");

console.time("Fibonacci (з мемоізацією)");
math.fibMemo(n);
console.timeEnd("Fibonacci (з мемоізацією)");

console.log("Factorial(5):", math.factorial(5));
console.log("Is Prime(17):", math.isPrime(17));
console.log("Range(1, 10, 2):", math.range(1, 10, 2));
console.log("Clamp(15, 0, 10):", math.clamp(15, 0, 10));
