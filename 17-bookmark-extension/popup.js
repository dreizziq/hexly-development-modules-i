import {entries,save,change} from './utils/storage.js';
async function render(){list.replaceChildren();for(const r of await entries()){
  if(!(r.title+' '+r.url+' '+(r.quote||'')).toLowerCase().includes(search.value.toLowerCase())) continue;
  if(filter.value&&r.read!==(filter.value==='read')) continue;
  const a=document.createElement('article'), link=document.createElement('a');link.href=r.url;link.target='_blank';link.textContent=r.title||r.url;a.append(link,document.createElement('br'),r.quote||'');
  for(const [label,fn] of [['Прочитано',()=>change(r.id,{read:!r.read})],['Копировать',()=>navigator.clipboard.writeText(r.quote||r.url)],['Удалить',()=>change(r.id,null)]]){
    const b=document.createElement('button');b.textContent=label;b.onclick=async()=>{await fn();await render()};a.append(b);
  }list.append(a);
}}
document.getElementById('save').onclick=async()=>{try{const [tab]=await chrome.tabs.query({active:true,currentWindow:true});if(!tab?.url||!/^https?:/.test(tab.url)) throw Error('Эта вкладка недоступна');await save({url:tab.url,title:tab.title});await render();}catch(e){error.textContent=e.message;}};
document.getElementById('search').oninput=render;document.getElementById('filter').onchange=render;
document.getElementById('export').onclick=async()=>{const blob=new Blob([JSON.stringify(await entries(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='saved.json';a.click();URL.revokeObjectURL(url);};
render();
