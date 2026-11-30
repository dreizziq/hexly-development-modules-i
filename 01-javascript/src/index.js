export const capitalizeFirstLetter = (str) => str ? str[0].toUpperCase() + str.slice(1) : '';
export const reverseString = (str) => [...str].reverse().join('');
export const countVowels = (str) => (str.match(/[aeiou]/gi) || []).length;
export const truncateText = (str, maxLength) => str.length > maxLength ? `${str.slice(0, maxLength)}...` : str;
export const removeSpaces = (str) => str.replace(/\s/g, '');
export const sumArray = (arr) => arr.reduce((sum, value) => sum + value, 0);
export const filterEvenNumbers = (arr) => arr.filter((value) => value % 2 === 0);
export const findMax = (arr) => Math.max(...arr);
export const flattenArray = (arr) => arr.flat(1);
export const uniqueValues = (arr) => [...new Set(arr)];

export function printNumbers(n) {
  for (let i = 1; i <= n; i += 1) console.log(i);
}

export function calculateFactorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i += 1) result *= i;
  return result;
}

export function generateMultiplicationTable(n) {
  const rows = [];
  for (let i = 1; i <= 10; i += 1) rows.push(`${n} * ${i} = ${n * i}`);
  return rows;
}

export function sumOfDigits(num) {
  let value = Math.abs(num);
  let sum = 0;
  while (value > 0) {
    sum += value % 10;
    value = Math.floor(value / 10);
  }
  return sum;
}

export const repeatString = (str, count) => Array.from({ length: Math.max(0, count) }, () => str).join('');

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(capitalizeFirstLetter('привет'), reverseString('abc'), countVowels('Hello'));
  console.log(sumArray([1, 2, 3]), filterEvenNumbers([1, 2, 3, 4]), findMax([4, 9, 2]));
  console.log(flattenArray([[1, 2], [3, [4]]]), uniqueValues([1, 2, 2, 3]));
  console.log(calculateFactorial(5), sumOfDigits(123), repeatString('ab', 3));
  console.log(generateMultiplicationTable(3).join('\n'));
}
