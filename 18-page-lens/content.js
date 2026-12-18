(()=>{
  const words=document.body.innerText.trim().split(/\s+/).filter(Boolean).length;
  const stats={words,minutes:Math.ceil(words/200),headings:document.querySelectorAll('h1,h2,h3,h4,h5,h6').length,external:[...document.links].filter(a=>a.hostname!==location.hostname).length,noAlt:document.querySelectorAll('img:not([alt]),img[alt=""]').length};
  const host=document.createElement('div');host.id='page-lens-host';document.documentElement.append(host);
  const root=host.attachShadow({mode:'open'});
  const style=document.createElement('style');style.textContent=':host{all:initial}section{position:fixed;right:16px;bottom:16px;z-index:2147483647;background:white;color:#182336;border:1px solid #718096;border-radius:12px;padding:12px;font:14px system-ui;box-shadow:0 3px 14px #0004}button{cursor:pointer;margin:3px;background:#2563eb;color:white;border:0;padding:6px;border-radius:5px}';root.append(style);
  const section=document.createElement('section'), toggle=document.createElement('button'), body=document.createElement('div'), info=document.createElement('p'), highlight=document.createElement('button');
  toggle.textContent='Page Lens';info.textContent=stats.words+' слов · '+stats.minutes+' мин · '+stats.headings+' заголовков · '+stats.external+' внешних ссылок · '+stats.noAlt+' изображений без alt';
  highlight.textContent='Подсветить заголовки';let active=false;const marks=new Map();
  function setHighlight(value){active=value;document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach(el=>{if(value){marks.set(el,el.style.outline);el.style.outline='2px solid #f59e0b';}else if(marks.has(el)){el.style.outline=marks.get(el);marks.delete(el);}});}
  highlight.onclick=async()=>{setHighlight(!active);await chrome.storage.local.set({highlight:active});};toggle.onclick=()=>body.hidden=!body.hidden;body.append(info,highlight);section.append(toggle,body);root.append(section);
  chrome.storage.local.get({highlight:false}).then(s=>setHighlight(s.highlight));
  chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes.highlight)setHighlight(!!changes.highlight.newValue);});
  chrome.runtime.onMessage.addListener((msg,sender,reply)=>{if(msg.type==='stats'){reply(stats);}if(msg.type==='highlight'){setHighlight(msg.value);reply({ok:true});}});
})();
