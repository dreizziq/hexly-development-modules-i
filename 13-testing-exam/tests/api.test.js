const request=require('supertest'),app=require('../src/app');
const {reset,sequelize,User,Gift}=require('./setup');
beforeEach(reset);afterAll(()=>sequelize.close());
const api=()=>request(app), credentials={email:'a@test.com',password:'secret123',name:'Student'};
async function register(email=credentials.email){return (await api().post('/api/auth/register').send({...credentials,email}).expect(201)).body;}
const auth=t=>'Bearer '+t;
async function gift(price=50){return Gift.create({title:'Gift',priceInPoints:price,stock:10});}
test('register returns identity and token',async()=>{const r=await register();expect(r).toMatchObject({email:credentials.email,name:credentials.name});expect(r.id).toBeDefined();expect(r.token).toBeTruthy();});
test('duplicate register',async()=>{await register();await api().post('/api/auth/register').send(credentials).expect(400);});
test('short password',async()=>{await api().post('/api/auth/register').send({...credentials,password:'123'}).expect(400);});
test('login',async()=>{await register();const r=await api().post('/api/auth/login').send(credentials).expect(200);expect(r.body.token).toBeTruthy();});
test('wrong login',async()=>{await register();await api().post('/api/auth/login').send({...credentials,password:'wrong'}).expect(401);});
test('logout clears cookie',async()=>{const r=await api().post('/api/auth/logout').expect(200);expect(r.headers['set-cookie'][0]).toContain('token=');});
test('catalog and missing gift',async()=>{const g=await gift();const list=await api().get('/api/gifts').expect(200);expect(list.body).toHaveLength(1);const one=await api().get('/api/gifts/'+g.id).expect(200);expect(one.body.title).toBe('Gift');await api().get('/api/gifts/999').expect(404);});
test('create order and list',async()=>{const u=await register(),g=await gift();const o=await api().post('/api/orders').set('Authorization',auth(u.token)).send({giftId:g.id}).expect(201);const r=await api().get('/api/orders/my').set('Authorization',auth(u.token)).expect(200);expect(r.body[0].id).toBe(o.body.id);});
test('orders require auth',async()=>{await api().post('/api/orders').send({}).expect(401);await api().get('/api/orders/my').expect(401);});
test('insufficient points',async()=>{const u=await register(),g=await gift(101);await api().post('/api/orders').set('Authorization',auth(u.token)).send({giftId:g.id}).expect(400);});
test('cancel own, reject foreign order',async()=>{const a=await register(),b=await register('b@test.com'),g=await gift();const o=(await api().post('/api/orders').set('Authorization',auth(a.token)).send({giftId:g.id})).body;await api().delete('/api/orders/'+o.id).set('Authorization',auth(b.token)).expect(400);const r=await api().delete('/api/orders/'+o.id).set('Authorization',auth(a.token)).expect(200);expect(r.body.status).toBe('cancelled');});
test('profile excludes password hash',async()=>{const u=await register();const r=await api().get('/api/me').set('Authorization',auth(u.token)).expect(200);expect(r.body).toMatchObject({id:u.id,email:u.email,name:u.name,points:100});expect(r.body.passwordHash).toBeUndefined();await api().get('/api/me').expect(401);});
