import ProductGrid from "./product-grid";
import { products } from "@/data/products";
export default function Products(){return <div className="min-h-screen bg-[#f6f7f9] px-4 py-10"><h1 className="mx-auto mb-7 max-w-7xl text-3xl font-bold">Адаптивная сетка товаров</h1><ProductGrid products={products}/></div>}
