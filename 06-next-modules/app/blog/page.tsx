import Link from "next/link";
const posts=[{id:1,title:"Введение в Next.js"},{id:2,title:"Маршруты и компоненты"}];
export default function Blog(){return <main><h1>Блог</h1>{posts.map(p=><p key={p.id}><Link href={`/blog/${p.id}`}>{p.title}</Link></p>)}</main>}
