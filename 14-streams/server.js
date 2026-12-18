const express=require('express'), path=require('node:path'), fs=require('node:fs/promises');
const {safeFile,list}=require('./services/files'), {stream}=require('./services/stream'), {sendArchive}=require('./services/archive');
const app=express(), files=path.join(__dirname,'files'), media=path.join(__dirname,'media');
app.use(express.static(path.join(__dirname,'public')));
const route=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
app.get('/api/files',route(async(req,res)=>res.json(await list(files))));
app.get('/api/media',route(async(req,res)=>res.json(await list(media))));
app.get('/media/:name',route(async(req,res)=>stream(req,res,await safeFile(media,req.params.name))));
app.get('/api/archive',route(async(req,res)=>{
  let names=req.query.files; if(!names) throw Object.assign(new Error('Choose files'),{status:400});
  if(!Array.isArray(names)) names=[names];
  const selected=await Promise.all([...new Set(names)].map(n=>safeFile(files,n)));
  await sendArchive(res,selected);
}));
app.use((err,req,res,next)=>{if(res.headersSent) return res.destroy(err); res.status(err.status||500).json({error:err.message});});
if(require.main===module) Promise.all([files,media].map(p=>fs.mkdir(p,{recursive:true}))).then(()=>app.listen(process.env.PORT||3000));
module.exports=app;
