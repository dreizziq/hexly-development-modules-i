const {
  getSubtotal,
  getQuantityDiscount,
  getCategoryDiscount,
  getBulkDiscount,
  getTotal,
  buildSummary,
} = require('../src/pricing');

const cart = [
  { id: 'book', title: 'Book', price: 2000, quantity: 1, category: 'books' },
  { id: 'phone', title: 'Phone', price: 4000, quantity: 2, category: 'electronics' },
];

describe('pricing', () => {
  test('computes subtotal from all cart lines', () => {
    expect(getSubtotal(cart)).toBe(10000);
  });

  test.each([
    [2, 0],
    [3, 15],
    [5, 50],
    [9, 90],
    [10, 150],
  ])('applies quantity discount at quantity %i', (quantity, expected) => {
    expect(getQuantityDiscount({ price: 100, quantity })).toBe(expected);
  });

  test('applies book and electronics discounts independently at the subtotal threshold', () => {
    expect(getCategoryDiscount(cart)).toBe(660);
  });

  test('does not apply the electronics discount below the subtotal threshold', () => {
    const smallCart = [{ id: 'phone', price: 1000, quantity: 1, category: 'electronics' }];
    expect(getCategoryDiscount(smallCart)).toBe(0);
  });

  test.each([
    [9, 0],
    [10, 300],
    [20, 1000],
  ])('applies whole-cart discount at %i units', (quantity, expected) => {
    expect(getBulkDiscount([{ price: 1000, quantity, category: 'misc' }])).toBe(expected);
  });

  test('subtracts all discounts from a regular cart', () => {
    const ordinaryCart = [
      { id: 'book', price: 100, quantity: 3, category: 'books' },
      { id: 'pen', price: 10, quantity: 1, category: 'misc' },
    ];
    // subtotal 310; quantity discount 15; book discount 15; bulk 0
    expect(getTotal(ordinaryCart)).toBe(280);
  });

  test('never returns a negative total for a negative subtotal', () => {
    // With the specified positive discount rates, discounts cannot exceed a
    // positive subtotal (their maximum is 27%). Use an invalid negative-price
    // edge case to exercise the required lower bound without changing rules.
    expect(getTotal([{ id: 'invalid', price: -100, quantity: 10, category: 'misc' }])).toBe(0);
  });

  test('builds a formatted summary', () => {
    expect(buildSummary([{ id: 'book', price: 100, quantity: 1, category: 'books' }])).toEqual({
      subtotal: '100,00 ₽',
      total: '95,00 ₽',
      itemsLabel: '1 товар',
      savings: '5,00 ₽',
    });
  });
});
