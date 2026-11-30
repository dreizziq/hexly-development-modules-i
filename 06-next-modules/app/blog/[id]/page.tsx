export default async function Post({params}:{params:Promise<{id:string}>}) { const {id}=await params; return <main><h1>Статья {id}</h1><p>Динамический маршрут /blog/[id].</p></main> }
