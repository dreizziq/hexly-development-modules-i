module.exports=[
  {id:'INV-2026-001',status:'paid',items:Array.from({length:28},(_,i)=>({title:'Товар '+(i+1),qty:i%3+1,price:150+i*25}))},
  {id:'INV-2026-002',status:'new',items:[{title:'Ноутбук',qty:2,price:75000}]},
  {id:'INV-2026-003',status:'cancelled',items:[{title:'Книга',qty:1,price:800}]}
];
