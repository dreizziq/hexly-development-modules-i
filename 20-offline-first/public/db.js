const db=()=>new Promise((resolve,reject)=>{const r=indexedDB.open('offline-tasks',1);r.onupgradeneeded=()=>{r.result.createObjectStore('tasks',{keyPath:'id'});r.result.createObjectStore('outbox',{keyPath:'seq',autoIncrement:true});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
export async function run(store,mode,fn){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction(store,mode),r=fn(tx.objectStore(store));let value;r.onsuccess=()=>value=r.result;tx.oncomplete=()=>{d.close();resolve(value)};tx.onerror=()=>reject(tx.error);});}
export const all=store=>run(store,'readonly',s=>s.getAll());
export const put=(store,value)=>run(store,'readwrite',s=>s.put(value));
export const remove=(store,key)=>run(store,'readwrite',s=>s.delete(key));
