const color=document.getElementById('color'),limit=document.getElementById('limit');
const settings=await chrome.storage.sync.get({color:'#2563eb',limit:200});color.value=settings.color;limit.value=settings.limit;
async function save(){if(!limit.reportValidity())return;await chrome.storage.sync.set({color:color.value,limit:Number(limit.value)});document.getElementById('result').textContent='Сохранено';}
color.oninput=save;limit.onchange=save;
