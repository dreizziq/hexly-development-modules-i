import Image from "next/image";
import type { Product } from "@/data/products";

export default function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <article className="w-full rounded-[28px] bg-white p-4 shadow-sm">
      <div className="rounded-[22px] bg-[#eef1f5] p-3">
        <Image src={product.image} alt={product.title} width={600} height={450} className="h-52 w-full object-contain" />
      </div>
      <h2 className="mt-5 text-xl font-bold lowercase text-slate-900">{product.title}</h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{product.description}</p>
      <p className="mt-3 text-sm text-slate-800">{product.price.toLocaleString("ru-RU")} ₽</p>
      <button onClick={onAdd} className="mt-4 w-full rounded-full bg-[#17233d] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#334563]">
        В корзину
      </button>
    </article>
  );
}
