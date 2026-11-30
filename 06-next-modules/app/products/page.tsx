import ProductGrid from "./product-grid";
const products=[{id:1,name:"Кроссовки",price:5600},{id:2,name:"Ботинки",price:11200},{id:3,name:"Туфли",price:7600},{id:4,name:"Сандалии",price:4600},{id:5,name:"Рюкзак",price:3200}];
export default function Products(){return <main><h1>Адаптивный каталог</h1><ProductGrid products={products}/></main>}
