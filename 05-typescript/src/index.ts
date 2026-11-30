import { countReadBooks, createBook, getBookInfo, markAsRead } from './library.js';

const studentName: string = 'Анна';
const studentAge: number = 20;
const isEnrolled: boolean = true;
const middleName: null = null;
const hobby: undefined = undefined;
const city = 'Москва';
const population = 12_000_000;
const isCapital = true;

export const formatPrice = (value: number): string => `${value.toLocaleString('ru-RU', { minimumFractionDigits: 2 })} ₽`;
export const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);
export const logMessage = (message: string): void => console.log(message);
export const repeat = (text: string, times = 2): string => text.repeat(times);
export const describeUser = (name: string, age?: number): string => age === undefined ? name : `${name}, возраст: ${age}`;

const books = [createBook('1984', 'Джордж Оруэлл', 1949), createBook('Мастер и Маргарита', 'Михаил Булгаков', 1967), createBook('Преступление и наказание', 'Фёдор Достоевский', 1866)];
if (books[0] && books[2]) {
  books[0] = markAsRead(books[0]);
  books[2] = markAsRead(books[2]);
}

console.log({ studentName, studentAge, isEnrolled, middleName, hobby, city, population, isCapital });
books.forEach((book) => console.log(getBookInfo(book)));
console.log(`Прочитано книг: ${countReadBooks(books)}`);
console.log(formatPrice(1234.5), clamp(15, 0, 10), repeat('abc'), describeUser('Иван', 25));
