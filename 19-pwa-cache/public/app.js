const el=id=>document.getElementById(id);
function network(){el('network').textContent=navigator.onLine?'В сети':'Офлайн';}
addEventListener('online',network);addEventListener('offline',network);network();
for(const name of ['news','tips']) fetch('/api/'+name).then(r=>r.json()).then(rows=>{for(const r of rows){const li=document.createElement('li');li.textContent=r.title||r;el(name).append(li);}}).catch(()=>{el(name).textContent='Нет данных в кэше';});
if('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
let prompt;addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;el('install').hidden=false;});
el('install').onclick=async()=>{if(prompt){await prompt.prompt();prompt=null;el('install').hidden=true;}};
