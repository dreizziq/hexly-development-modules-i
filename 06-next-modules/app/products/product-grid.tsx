"use client";
import {useState} from "react";
type Product={id:number;name:string;price:number};
export default function ProductGrid({products}:{products:Product[]}){const [cart,setCart]=useState<number[]>([]);return <><p>В корзине: {cart.length}</p><div className="grid">{products.map(p=><article className="card" key={p.id}><h2>{p.name}</h2><p>{p.price.toLocaleString("ru-RU")} ₽</p><button className="button" onClick={()=>setCart([...cart,p.id])}>В корзину</button></article>)}</div></>}
