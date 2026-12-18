const express=require('express'),fs=require('node:fs/promises'),path=require('node:path'),app=express(),file=path.join(__dirname,'data/tasks.json');
let queue=Promise.resolve();
const mutate=fn=>{const p=queue.then(async()=>{const data=JSON.parse(await fs.readFile(file,'utf8'));const result=fn(data);await fs.writeFile(file,JSON.stringify(data,null,2));return result;});queue=p.catch(()=>{});return p;};
app.use(express.json());app.use(express.static(path.join(__dirname,'public')));
app.get('/api/tasks',async(req,res,next)=>{try{res.json(JSON.parse(await fs.readFile(file,'utf8')).tasks)}catch(e){next(e)}});
async function update(req,res,next){try{
  const key=req.get('Idempotency-Key');if(!key)return res.status(400).json({error:'Missing idempotency key'});
  const result=await mutate(data=>{if(data.processed.includes(key))return {repeat:true};
    const id=req.params.id||req.body.id;let task=data.tasks.find(t=>t.id===id);
    if(req.method==='POST'){if(!id||!req.body.title)throw Object.assign(Error('Invalid task'),{status:400});if(!task){task={id,title:req.body.title,done:!!req.body.done};data.tasks.push(task);}}
    if(req.method==='PATCH'){if(!task)throw Object.assign(Error('Not found'),{status:404});if(typeof req.body.done==='boolean')task.done=req.body.done;if(req.body.title)task.title=req.body.title;}
    if(req.method==='DELETE') data.tasks=data.tasks.filter(t=>t.id!==id);
    data.processed.push(key);return task||{};
  });res.status(req.method==='DELETE'?204:req.method==='POST'&&!result.repeat?201:200).json(result);
}catch(e){next(e);}}
app.post('/api/tasks',update);app.patch('/api/tasks/:id',update);app.delete('/api/tasks/:id',update);
app.use((e,req,res,next)=>res.status(e.status||500).json({error:e.message}));
app.listen(process.env.PORT||3000);
