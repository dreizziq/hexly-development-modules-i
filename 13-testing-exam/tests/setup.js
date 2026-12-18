const db=require('../src/models');
async function reset(){await db.sequelize.sync({force:true});}
module.exports={...db,reset};
