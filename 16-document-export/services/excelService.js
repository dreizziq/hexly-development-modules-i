const Excel=require('exceljs');
function autoFitColumns(sheet){sheet.columns.forEach(c=>{let w=10;c.eachCell({includeEmpty:false},cell=>{w=Math.max(w,String(cell.text||'').length+2)});c.width=Math.min(w,50)});}
async function makeExcel(orders,res){
  const wb=new Excel.Workbook(), sheet=wb.addWorksheet('Отчёт по заказам',{views:[{state:'frozen',ySplit:1}]});
  sheet.columns=[{header:'№ заказа',key:'id'},{header:'Позиция',key:'title'},{header:'Кол-во',key:'qty'},{header:'Цена',key:'price'},{header:'Сумма',key:'total'}];
  for(const o of orders) for(const i of o.items){const n=sheet.rowCount+1;sheet.addRow({...i,id:o.id,total:{formula:'C'+n+'*D'+n,result:i.qty*i.price}});}
  const end=sheet.rowCount;sheet.addRow({title:'Итого',total:{formula:'SUM(E2:E'+end+')',result:orders.reduce((s,o)=>s+o.items.reduce((v,i)=>v+i.qty*i.price,0),0)}});
  sheet.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'}};sheet.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF1F2937'}};
  sheet.eachRow(r=>r.eachCell(c=>{c.border={bottom:{style:'thin'}}}));sheet.getColumn(4).numFmt=sheet.getColumn(5).numFmt='#,##0.00 "₽"';sheet.autoFilter='A1:E'+end;autoFitColumns(sheet);
  const summary=wb.addWorksheet('Сводка');summary.addRows([['Заказ','Статус'],...orders.map(o=>[o.id,o.status])]);
  summary.getCell('A'+(orders.length+2)).value='Количество заказов';
  summary.getCell('B'+(orders.length+2)).value={formula:'COUNTA(A2:A'+(orders.length+1)+')',result:orders.length};
  summary.getCell('A'+(orders.length+3)).value='Итого';
  summary.getCell('B'+(orders.length+3)).value={formula:"'Отчёт по заказам'!E"+(end+1),result:orders.reduce((s,o)=>s+o.items.reduce((v,i)=>v+i.qty*i.price,0),0)};
  summary.getRow(1).font={bold:true};summary.getColumn(1).width=24;summary.getColumn(2).width=18;
  await wb.xlsx.write(res);res.end();
}
module.exports={makeExcel,autoFitColumns};
