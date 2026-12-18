const express=require('express'),path=require('node:path'),app=express();
app.get('/api/news',(req,res)=>res.json([{title:'Новая версия приложения'},{title:'Обновление материалов'}]));
app.get('/api/tips',(req,res)=>res.json(['Проверяйте кэш','Используйте HTTPS в сети']));
app.use(express.static(path.join(__dirname,'public')));app.listen(process.env.PORT||3000);
