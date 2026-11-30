import Link from "next/link";
export default function Courses(){return <main><h1>Курсы</h1>{["React","TypeScript","Next.js"].map((c,i)=><p key={c}><Link href={`/courses/${i+1}`}>{c}</Link></p>)}</main>}
