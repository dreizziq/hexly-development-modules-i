const PDF=require('pdfkit'), QR=require('qrcode'), fs=require('node:fs'), path=require('node:path');
async function makePdf(order,res,base){
  const qr=await QR.toBuffer(base+'/api/orders/'+order.id);
  const doc=new PDF({margin:45,bufferPages:true});doc.pipe(res);
  const font=path.join(__dirname,'../fonts/regular.ttf'), bold=path.join(__dirname,'../fonts/bold.ttf');
  doc.registerFont('regular',font).registerFont('bold',bold);
  function header(){doc.font('bold').fontSize(13).text('Накладная '+order.id);doc.moveDown();doc.fontSize(10).text('Позиция                         Количество                  Цена                  Сумма');doc.moveDown(.5);}
  header();let total=0;
  for(const i of order.items){if(doc.y>710){doc.addPage();header();}total+=i.qty*i.price;doc.font('regular').text(i.title+'       '+i.qty+'       '+i.price+' ₽       '+i.qty*i.price+' ₽');}
  if(doc.y>620) doc.addPage();doc.moveDown().font('bold').text('Итого '+total+' ₽');doc.image(qr,{width:85});doc.moveDown();
  const range=doc.bufferedPageRange();for(let n=0;n<range.count;n++){doc.switchToPage(n);doc.font('regular').fontSize(9).text('Страница '+(n+1)+' из '+range.count,45,755,{lineBreak:false});}doc.end();
}
module.exports={makePdf};
