const sharp=require('sharp'), fs=require('node:fs/promises'), path=require('node:path'), {randomUUID}=require('node:crypto');
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function format(b){
  if(b.length>=3&&b[0]===255&&b[1]===216&&b[2]===255) return 'jpeg';
  if(b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'png';
  if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP') return 'webp';
  return null;
}
async function processImage(buffer,quality,watermark,dir){
  const originalFormat=format(buffer);
  if(!originalFormat) throw Object.assign(new Error('Неверный формат изображения'),{status:400});
  if(!Number.isInteger(quality)||quality<30||quality>95) throw Object.assign(new Error('Качество должно быть от 30 до 95'),{status:400});
  const id=randomUUID(); await fs.mkdir(dir,{recursive:true});
  const thumb=path.join(dir,id+'-thumb.webp'), full=path.join(dir,id+'-full.webp');
  try{
    await sharp(buffer).rotate().resize(320,240,{fit:'inside',withoutEnlargement:true}).webp({quality}).toFile(thumb);
    let img=sharp(buffer).rotate().resize(1600,1200,{fit:'inside',withoutEnlargement:true});
    const meta=await img.clone().toBuffer({resolveWithObject:true}); const {width,height}=meta.info;
    if(watermark&&width>=80&&height>=32){
      const w=Math.min(width,Math.max(80,watermark.length*12)), h=Math.min(height,32);
      const svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="#000" opacity=".55"/><text x="5" y="22" font-size="16" fill="white">'+escape(watermark.slice(0,30))+'</text></svg>');
      img=img.composite([{input:svg,gravity:'southeast'}]);
    }
    const info=await img.webp({quality}).toFile(full);
    return {id,originalFormat,originalSize:buffer.length,finalSize:info.size,saving:Number((100*(1-info.size/buffer.length)).toFixed(1)),width,height,thumbUrl:'/uploads/'+id+'-thumb.webp',fullUrl:'/uploads/'+id+'-full.webp'};
  }catch(e){await Promise.all([thumb,full].map(f=>fs.rm(f,{force:true})));throw Object.assign(e,{status:400});}
}
module.exports={format,processImage};
