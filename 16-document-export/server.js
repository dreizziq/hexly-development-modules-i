const express=require('express'),path=require('node:path'),orders=require('./data/orders');
const {makePdf}=require('./services/pdfService'),{makeExcel}=require('./services/excelService');
const app=express(), list=req=>orders.filter(o=>!req.query.status||o.status===req.query.status);
app.use(express.static(path.join(__dirname,'public')));
app.get('/api/orders',(req,res)=>res.json(list(req)));
app.get('/api/orders/export/xlsx',async(req,res,next)=>{try{const rows=list(req);if(!rows.length)return res.status(404).json({error:'Нет заказов'});res.type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet').attachment('orders.xlsx');await makeExcel(rows,res);}catch(e){next(e);}});
app.get('/api/orders/:id/pdf',async(req,res,next)=>{try{const o=orders.find(o=>o.id===req.params.id);if(!o)return res.status(404).json({error:'Нет заказа'});res.type('application/pdf').set('Content-Disposition',(req.query.download?'attachment':'inline')+'; filename="order-'+o.id+'.pdf"');await makePdf(o,res,req.protocol+'://'+req.get('host'));}catch(e){next(e);}});
app.get('/api/orders/:id',(req,res)=>{const o=orders.find(o=>o.id===req.params.id);o?res.json(o):res.status(404).json({error:'Нет заказа'});});
app.listen(process.env.PORT||3000);
