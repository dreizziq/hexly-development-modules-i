const db = require('../src/models');
const user = (n = 1) => db.User.create({name: 'User ' + n, email: 'user' + n + '@example.com'});
const category = (n = 1) => db.Category.create({name: 'Category ' + n, slug: 'category-' + n});
const product = (categoryId, n = 1) => db.Product.create({name: 'Product ' + n, sku: 'SKU-' + n, price: 20, stock: 10, categoryId});
const order = (userId) => db.Order.create({userId, totalAmount: 20});
const item = (orderId, productId, quantity = 1) => db.OrderItem.create({orderId, productId, quantity, unitPrice: 20});
function lifecycle() {
  beforeAll(async () => { await db.sequelize.sync({force: true}); });
  beforeEach(async () => { await db.sequelize.sync({force: true}); });
  afterAll(async () => { await db.sequelize.close(); });
}
module.exports = {...db, user, category, product, order, item, lifecycle};
