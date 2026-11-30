import { sequelize, Category, Article, Op } from "./models/index.js";

await sequelize.sync({alter:true});
if(await Category.count()===0){const tech=await Category.create({name:"Технологии"});const life=await Category.create({name:"Образование"});await Article.bulkCreate([{title:"Первый модуль",body:"Работа с моделями",published:true,categoryId:tech.id},{title:"Связи таблиц",body:"Один ко многим",published:true,categoryId:tech.id},{title:"Черновик",body:"План статьи",published:false,categoryId:life.id}]);}

console.log("1. Все статьи:", (await Article.findAll({include:{model:Category,as:"category"}})).map(a=>a.toJSON()));
console.log("2. Опубликованные по дате:", (await Article.findAll({where:{published:true},order:[["createdAt","DESC"]]})).length);
console.log("3. Статьи по названию категории:", (await Article.findAll({include:{model:Category,as:"category",where:{name:{[Op.like]:"%Тех%"}}}})).length);
console.log("4. Категории без статей тоже видны:", (await Category.findAll({include:{model:Article,as:"articles",required:false}})).length);
console.log("5. В опубликованных категориях:", (await Category.findAll({include:{model:Article,as:"articles",where:{published:true},required:false},order:[["name","ASC"]]})).length);
await sequelize.close();
