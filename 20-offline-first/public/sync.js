import {all,put,remove} from './db.js';
let isSyncing=false;
export async function enqueue(method,id,body){await put('outbox',{method,id,body,key:crypto.randomUUID()});}
export async function sync(log,refresh){if(isSyncing||!navigator.onLine)return;isSyncing=true;
  try{for(const op of await all('outbox')){
    const url='/api/tasks'+(op.method==='POST'?'':'/'+op.id);
    const r=await fetch(url,{method:op.method,headers:{'Content-Type':'application/json','Idempotency-Key':op.key},body:op.method==='DELETE'?undefined:JSON.stringify(op.body)});
    if(!r.ok)throw Error('HTTP '+r.status);await remove('outbox',op.seq);
    const t=(await all('tasks')).find(t=>t.id===op.id);if(t){t.pending=(await all('outbox')).some(x=>x.id===t.id);await put('tasks',t);}
    log(methodLabel(op.method)+' '+op.id);
  }}catch(e){log('Ошибка: '+e.message)}finally{isSyncing=false;await refresh();}
}
function methodLabel(m){return m+' отправлен';}
