async function init(){try{
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});if(!tab?.url||!/^https?:/.test(tab.url)) throw Error('Недоступная страница');
  const s=await chrome.tabs.sendMessage(tab.id,{type:'stats'});document.getElementById('stats').textContent=JSON.stringify(s);
  const h=document.getElementById('highlight');h.checked=(await chrome.storage.local.get({highlight:false})).highlight;
  h.onchange=async()=>{await chrome.storage.local.set({highlight:h.checked});await chrome.tabs.sendMessage(tab.id,{type:'highlight',value:h.checked});};
  async function render(note){const rows=await chrome.runtime.sendMessage({type:'notes',url:tab.url,note});const list=document.getElementById('notes');list.replaceChildren();for(const n of rows){const li=document.createElement('li');li.textContent=n.text;list.append(li);}}
  document.getElementById('save').onclick=async()=>{const el=document.getElementById('note');if(el.value.trim()){await render(el.value.trim());el.value='';}};await render();
}catch(e){document.getElementById('stats').textContent='Расширение недоступно на этой странице';}}
init();
