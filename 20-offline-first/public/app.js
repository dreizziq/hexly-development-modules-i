import {all,put,remove} from './db.js';
import {enqueue,sync} from './sync.js';
const el=id=>document.getElementById(id);
function log(s){const li=document.createElement('li');li.textContent=new Date().toLocaleTimeString()+' '+s;el('log').prepend(li);}
async function render(){el('network').textContent=navigator.onLine?'В сети':'Офлайн';el('count').textContent='В очереди: '+(await all('outbox')).length;el('tasks').replaceChildren();
  for(const t of await all('tasks')){const li=document.createElement('li'),check=document.createElement('input'),del=document.createElement('button');check.type='checkbox';check.checked=t.done;
    check.onchange=async()=>{t.done=check.checked;t.pending=true;await put('tasks',t);await enqueue('PATCH',t.id,{done:t.done});await run();};
    del.textContent='Удалить';del.onclick=async()=>{await remove('tasks',t.id);await enqueue('DELETE',t.id);await run();};
    li.append(check,t.title+' · '+(t.pending?'Ожидает отправки':'Синхронизировано')+' ',del);el('tasks').append(li);
  }}
async function run(){await render();await sync(log,render);}
el('form').onsubmit=async e=>{e.preventDefault();const title=el('title').value.trim();if(!title)return;const t={id:crypto.randomUUID(),title,done:false,pending:true};await put('tasks',t);await enqueue('POST',t.id,t);el('form').reset();await run();};
el('sync').onclick=run;addEventListener('online',run);addEventListener('offline',render);
if('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js');
async function init(){if(navigator.onLine&&!(await all('outbox')).length){try{const rows=await(await fetch('/api/tasks')).json();for(const t of rows) await put('tasks',{...t,pending:false});}catch{}}await run();}
init();
