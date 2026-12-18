const PDF=require('pdfkit'), QR=require('qrcode'), path=require('node:path');
async function makePdf(order,res,base){
  const qr=await QR.toBuffer(base+'/api/orders/'+order.id);
  const doc=new PDF({margin:45,bufferPages:true});doc.pipe(res);
  doc.registerFont('regular',path.join(__dirname,'../fonts/regular.ttf'))
     .registerFont('bold',path.join(__dirname,'../fonts/bold.ttf'));
  const xs=[45,285,355,440], widths=[230,60,75,105];
  function header(){
    doc.font('bold').fontSize(16).text('Накладная '+order.id);
    doc.moveDown().fontSize(10);
    const y=doc.y;
    ['Позиция','Кол-во','Цена','Сумма'].forEach((s,i)=>doc.text(s,xs[i],y,{width:widths[i],lineBreak:false}));
    doc.y=y+20;doc.moveTo(45,doc.y).lineTo(550,doc.y).stroke();doc.y+=6;
  }
  header();let total=0;
  for(const item of order.items){
    doc.font('regular').fontSize(10);
    const height=Math.max(16,doc.heightOfString(item.title,{width:widths[0]}))+8;
    if(doc.y+height>710){doc.addPage();header();}
    const y=doc.y;[item.title,String(item.qty),item.price.toFixed(2), (item.qty*item.price).toFixed(2)].forEach((s,i)=>doc.text(s,xs[i],y,{width:widths[i]}));
    doc.y=y+height;doc.moveTo(45,doc.y).lineTo(550,doc.y).strokeColor('#dddddd').stroke().strokeColor('#000000');doc.y+=4;
    total+=item.qty*item.price;
  }
  if(doc.y>620) doc.addPage();
  doc.moveDown().font('bold').text('Итого '+total.toFixed(2)+' ₽');
  doc.image(qr,{width:75});
  const range=doc.bufferedPageRange();
  for(let n=0;n<range.count;n++){doc.switchToPage(n);doc.font('regular').fontSize(9).text('Страница '+(n+1)+' из '+range.count,45,755,{lineBreak:false});}
  doc.end();
}
module.exports={makePdf};
