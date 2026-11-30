import Link from "next/link";
export default function CoursesLayout({children}:{children:React.ReactNode}){return <section><aside style={{padding:"12px 24px",background:"#e5edf8"}}><Link href="/courses">Все курсы</Link></aside>{children}</section>}
