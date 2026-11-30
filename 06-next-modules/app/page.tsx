import ProductGrid from "./products/product-grid";
import { products } from "@/data/products";
export default function Home() { return <div className="min-h-screen bg-[#f6f7f9] px-4 py-10"><header className="mx-auto mb-8 max-w-7xl"><p className="text-xs font-semibold uppercase tracking-[.22em] text-slate-500">Дом керамики</p><h1 className="mt-2 text-3xl font-bold text-slate-900">Коллекция для дома</h1><p className="mt-2 text-slate-500">Тактильная керамика для ежедневных ритуалов</p></header><ProductGrid products={products}/></div>; }
