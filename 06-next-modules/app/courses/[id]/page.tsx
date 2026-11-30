export default async function Course({params}:{params:Promise<{id:string}>}){const {id}=await params;return <main><h1>Курс {id}</h1><p>Детальная страница курса с динамическим параметром.</p></main>}
