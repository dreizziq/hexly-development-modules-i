import "dotenv/config";
import data from "../../client/src/data.json" with { type:"json" };
import {sequelize,User,Category,Product,Order,OrderItem} from "./models/index.js";
const source=data.variantA;
await sequelize.sync({alter:true});
for(const u of source.users) await User.findOrCreate({where:{login:u.login},defaults:{fullName:u.full_name,role:u.role_code}});
const cats={}; for(const c of source.categories){const [row]=await Category.findOrCreate({where:{name:c.name}});cats[c.id]=row.id;}
for(const p of source.products){const stock=p.variants.reduce((n,v)=>n+v.quantity,0);await Product.findOrCreate({where:{name:p.name},defaults:{CategoryId:cats[p.category_id],manufacturer:p.manufacturer_name,composition:p.composition,description:p.description,price:p.base_price,image:p.image||"/picture.png",stock}});}
await sequelize.close();console.log("Seed completed");
