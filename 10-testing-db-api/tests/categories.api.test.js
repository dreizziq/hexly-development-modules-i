const request = require('supertest');
const app = require('../src/app');
const {User, Category, Product, Order, OrderItem, user, category, product, order, item, lifecycle} = require('./helpers');
lifecycle();
const api = () => request(app);
test('create category', async () => {const r=await api().post('/api/categories').send({name:'Books',slug:'books'}).expect(201); expect(r.body).toMatchObject({success:true,data:{slug:'books'}}); expect(r.body.data.id).toBeDefined();});
test('duplicate category slug conflicts', async () => {await category(); await api().post('/api/categories').send({name:'Other',slug:'category-1'}).expect(409);});
test('delete missing category', async () => {await api().delete('/api/categories/99999').expect(404);});
test('category with products cannot be deleted', async () => {const c=await category(); await product(c.id); const r=await api().delete('/api/categories/'+c.id).expect(409); expect(r.body.success).toBe(false); expect(await Category.findByPk(c.id)).not.toBeNull();});
