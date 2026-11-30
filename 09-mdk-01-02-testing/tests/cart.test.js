const { createCart, addItem, removeItem, countItems } = require('../src/cart');

const book = { id: 'book', title: 'Book', price: 500, quantity: 1, category: 'books' };
const mouse = { id: 'mouse', title: 'Mouse', price: 1200, quantity: 2, category: 'electronics' };

describe('cart operations', () => {
  test('createCart returns an empty array', () => {
    expect(createCart()).toEqual([]);
  });

  test('addItem adds a new item and preserves its fields', () => {
    const cart = addItem(createCart(), book);
    expect(cart).toHaveLength(1);
    expect(cart[0]).toEqual(book);
  });

  test('addItem sums quantity for an existing id', () => {
    const cart = addItem(addItem(createCart(), book), { ...book, quantity: 2 });
    expect(cart).toHaveLength(1);
    expect(cart[0]).toEqual({ ...book, quantity: 3 });
  });

  test('removeItem removes only the requested id', () => {
    expect(removeItem([book, mouse], 'book')).toEqual([mouse]);
  });

  test('countItems counts units across all items', () => {
    expect(countItems([book, mouse])).toBe(3);
  });
});
