const fs=require('node:fs'), fsp=require('node:fs/promises'), path=require('node:path'), {pipeline}=require('node:stream/promises'), {performance}=require('node:perf_hooks');
async function main(){
  const dir=path.join(__dirname,'tmp'); await fsp.mkdir(dir,{recursive:true});
  const input=path.join(dir,'sample.bin'), output=path.join(dir,'copy.bin');
  const fh=await fsp.open(input,'w'); try{const block=Buffer.alloc(1024*1024,65);for(let i=0;i<64;i++) await fh.write(block);}finally{await fh.close();}
  for(const mode of ['buffer','stream']){
    const start=performance.now(), before=process.memoryUsage().rss; let peak=before;
    const timer=setInterval(()=>peak=Math.max(peak,process.memoryUsage().rss),5);
    try{if(mode==='buffer'){const b=await fsp.readFile(input);peak=Math.max(peak,process.memoryUsage().rss);await fsp.writeFile(output,b);}else await pipeline(fs.createReadStream(input),fs.createWriteStream(output));}
    finally{clearInterval(timer);}
    console.log(mode,Math.round(performance.now()-start)+'ms','RSS peak '+(peak/1048576).toFixed(1)+' MB');
  }
  await fsp.rm(dir,{recursive:true,force:true});
}
main().catch(console.error);
