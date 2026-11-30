import Counter from "@/components/counter";
import { saveMessage } from "../actions";
export const dynamic="force-static";
export default async function ServerDemo(){console.log("Server Component rendered",new Date().toISOString());return <main><h1>Server и Client Components</h1><p>Эта страница формируется сервером.</p><Counter/><form action={saveMessage} style={{marginTop:24}}><input name="message" placeholder="Сообщение" required/><button className="button">Отправить Server Action</button></form></main>}
