const { formatPrice, pluralizeItems } = require('../src/formatter');

describe('formatPrice', () => {
  test('formats thousands separators, kopecks and ruble sign', () => {
    expect(formatPrice(1234.5)).toBe('1 234,50 ₽');
  });

  test('rejects non-numeric amounts', () => {
    expect(() => formatPrice('100')).toThrow('Amount must be a number');
  });
});

describe('pluralizeItems', () => {
  test.each([
    [1, '1 товар'],
    [3, '3 товара'],
    [11, '11 товаров'],
    [21, '21 товар'],
  ])('pluralizes %i correctly', (count, expected) => {
    expect(pluralizeItems(count)).toBe(expected);
  });
});
