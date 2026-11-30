export type Book = { title: string; author: string; year: number; isRead: boolean };

export function createBook(title: string, author: string, year: number): Book {
  return { title, author, year, isRead: false };
}

export const markAsRead = (book: Book): Book => ({ ...book, isRead: true });
export const getBookInfo = (book: Book): string => `${book.title}, ${book.author}, ${book.year} — ${book.isRead ? 'прочитана' : 'не прочитана'}`;
export const countReadBooks = (books: Book[]): number => books.filter((book) => book.isRead).length;
