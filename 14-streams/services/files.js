const fs=require('node:fs/promises'), path=require('node:path');
async function safeFile(root,name){
  if(typeof name!=='string'||!name||name!==path.basename(name)||name.includes('\\')||name.includes('/')) throw Object.assign(new Error('Invalid path'),{status:400});
  const base=await fs.realpath(root);
  let full; try{full=await fs.realpath(path.join(base,name));}catch{throw Object.assign(new Error('File not found'),{status:404});}
  if(path.dirname(full)!==base) throw Object.assign(new Error('Invalid path'),{status:400});
  const stat=await fs.stat(full); if(!stat.isFile()) throw Object.assign(new Error('Not a file'),{status:404});
  return {full,stat,name};
}
async function list(root){const entries=await fs.readdir(root,{withFileTypes:true}); return Promise.all(entries.filter(e=>e.isFile()).map(async e=>({name:e.name,size:(await fs.stat(path.join(root,e.name))).size})));}
module.exports={safeFile,list};
