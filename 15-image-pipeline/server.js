const express=require('express'), multer=require('multer'), fs=require('node:fs/promises'), path=require('node:path');
const {processImage}=require('./mediaService');
const app=express(), dir=path.join(__dirname,'uploads'), manifest=path.join(dir,'manifest.json');
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:5*1024*1024,files:1}}).single('image');
let pending=Promise.resolve();
function locked(fn){const next=pending.then(fn);pending=next.catch(()=>{});return next;}
async function read(){try{return JSON.parse(await fs.readFile(manifest,'utf8'));}catch(e){if(e.code==='ENOENT') return []; throw e;}}
async function write(rows){await fs.mkdir(dir,{recursive:true}); await fs.writeFile(manifest,JSON.stringify(rows,null,2));}
app.use(express.static(path.join(__dirname,'public')));app.use('/uploads',express.static(dir,{dotfiles:'deny',index:false}));
app.get('/api/images',async(req,res,next)=>{try{res.json(await read());}catch(e){next(e);}});
app.post('/api/images',upload,async(req,res,next)=>{try{
  if(!req.file) return res.status(400).json({error:'Выберите файл'});
  const row=await processImage(req.file.buffer,Number(req.body.quality??80),String(req.body.watermark||'').slice(0,30),dir);
  await locked(async()=>write([row,...await read()]));res.status(201).json(row);
}catch(e){next(e);}});
app.delete('/api/images/:id',async(req,res,next)=>{try{
  await locked(async()=>{const rows=await read(), row=rows.find(r=>r.id===req.params.id);
    if(!row) throw Object.assign(new Error('Не найдено'),{status:404});
    await Promise.all(['thumb','full'].map(s=>fs.rm(path.join(dir,row.id+'-'+s+'.webp'),{force:true})));
    await write(rows.filter(r=>r!==row));});res.status(204).end();
}catch(e){next(e);}});
app.use((e,req,res,next)=>res.status(e instanceof multer.MulterError?413:e.status||500).json({error:e.message}));
if(require.main===module) app.listen(process.env.PORT||3000);
module.exports=app;
