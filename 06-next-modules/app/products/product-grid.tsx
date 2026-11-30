"use client";
import {useState} from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/data/products";
export default function ProductGrid({products}:{products:Product[]}){const [cartCount,setCartCount]=useState(0);return <><p className="mb-5 text-sm text-slate-500">В корзине: {cartCount}</p><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map(product=><ProductCard key={product.id} product={product} onAdd={()=>setCartCount(cartCount+1)}/>)}</div><div className="mt-10 flex justify-center"><button className="rounded-full bg-[#17233d] px-10 py-4 font-semibold uppercase text-white transition-colors hover:bg-[#334563]">Смотреть всю коллекцию</button></div></>}
