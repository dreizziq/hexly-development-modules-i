import { sequelize, Category, Article } from "./models/index.js";
await sequelize.sync({force:true});
const categories=await Category.bulkCreate([{name:"Технологии"},{name:"Образование"}]);
await Article.bulkCreate([{title:"Первая статья",body:"Текст первой статьи",published:true,categoryId:categories[0].id},{title:"Вторая статья",body:"Текст второй статьи",published:true,categoryId:categories[0].id},{title:"Учебный план",body:"Черновик",published:false,categoryId:categories[1].id}]);
await sequelize.close();
