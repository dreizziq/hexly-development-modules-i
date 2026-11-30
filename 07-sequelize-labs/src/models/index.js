import { Sequelize, DataTypes, Op } from "sequelize";
export const sequelize = new Sequelize({ dialect:"sqlite", storage:"./learning.sqlite", logging:false });
export const Category = sequelize.define("Category", { name:{type:DataTypes.STRING,allowNull:false,unique:true} });
export const Article = sequelize.define("Article", { title:{type:DataTypes.STRING,allowNull:false}, body:{type:DataTypes.TEXT,allowNull:false}, published:{type:DataTypes.BOOLEAN,defaultValue:false} });
Category.hasMany(Article,{as:"articles",foreignKey:{name:"categoryId",allowNull:false}}); Article.belongsTo(Category,{as:"category",foreignKey:{name:"categoryId",allowNull:false}});
export { Op };
