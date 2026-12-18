export async function entries(){return (await chrome.storage.local.get('entries')).entries||[];}
export async function save(entry){const rows=await entries();const key=entry.url+'\n'+(entry.quote||'');if(rows.some(r=>r.key===key)) return;rows.unshift({...entry,key,id:crypto.randomUUID(),read:false,created:Date.now()});await chrome.storage.local.set({entries:rows.slice(0,200)});}
export async function change(id,patch){const rows=await entries();await chrome.storage.local.set({entries:rows.flatMap(r=>r.id!==id?[r]:patch?[{...r,...patch}]:[])});}
