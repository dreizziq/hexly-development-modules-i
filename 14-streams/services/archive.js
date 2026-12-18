const archiver=require('archiver');
async function sendArchive(res,files){
  res.type('application/zip').attachment('bundle.zip');
  const archive=archiver('zip',{zlib:{level:9}});
  archive.on('error',err=>{if(!res.headersSent) res.status(500).json({error:err.message}); else res.destroy(err);});
  res.on('close',()=>{if(!res.writableFinished) archive.abort();});
  archive.pipe(res);
  for(const f of files) archive.file(f.full,{name:f.name});
  archive.append(new Date().toISOString()+'\n'+files.map(f=>f.name).join('\n'),{name:'manifest.txt'});
  await archive.finalize();
}
module.exports={sendArchive};
