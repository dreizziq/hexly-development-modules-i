import "dotenv/config";
import data from "../../client/src/data.json" with { type:"json" };
import {sequelize,User,Category,Product,Order} from "./models/index.js";
const source=data.variantA;
await sequelize.sync({alter:true});
for(const u of source.users) await User.findOrCreate({where:{login:u.login},defaults:{fullName:u.full_name,role:u.role_code}});
const cats={}; for(const c of source.categories){const [row]=await Category.findOrCreate({where:{name:c.name}});cats[c.id]=row.id;}
for(const p of source.products){const stock=p.variants.reduce((n,v)=>n+v.quantity,0);await Product.findOrCreate({where:{name:p.name},defaults:{CategoryId:cats[p.category_id],manufacturer:p.manufacturer_name,composition:p.composition,description:p.description,price:p.base_price,image:p.image||"/picture.png",stock}});}
if(await Order.count()===0){for(const [index,sourceOrder] of source.orders.entries()){const sourceUser=source.users.find(u=>u.id===sourceOrder.user_id);const user=await User.findOne({where:{login:sourceUser.login}});const total=sourceOrder.items.reduce((sum,item)=>sum+item.quantity*item.unit_price,0);const order=await Order.create({UserId:user.id,status:index===0?"new":"processing",total,createdAt:new Date(sourceOrder.order_date)});for(const line of sourceOrder.items){const product=await Product.findOne({where:{name:line.product_name}});await order.addProduct(product,{through:{quantity:line.quantity,price:line.unit_price}});}}}
await sequelize.close();console.log("Seed completed");
