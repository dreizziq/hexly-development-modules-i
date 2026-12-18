const fs=require('node:fs'), {pipeline}=require('node:stream/promises');
async function stream(req,res,file){
  const size=file.stat.size, range=req.headers.range;
  res.setHeader('Accept-Ranges','bytes');
  let start=0,end=size-1;
  if(range){
    const m=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(!m||(!m[1]&&!m[2])) return res.status(416).set('Content-Range','bytes */'+size).end();
    if(!m[1]){start=Math.max(0,size-Number(m[2]));}else{start=Number(m[1]); if(m[2]) end=Math.min(end,Number(m[2]));}
    if(start>end||start>=size||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)) return res.status(416).set('Content-Range','bytes */'+size).end();
    res.status(206).set('Content-Range','bytes '+start+'-'+end+'/'+size);
  }
  res.type(file.name); res.setHeader('Content-Length',Math.max(0,end-start+1));
  if(!size) return res.end();
  await pipeline(fs.createReadStream(file.full,{start,end}),res);
}
module.exports={stream};
