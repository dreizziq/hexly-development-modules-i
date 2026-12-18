const color=document.getElementById('color');color.value=(await chrome.storage.sync.get({color:'#2563eb'})).color;
color.oninput=async()=>{await chrome.storage.sync.set({color:color.value});document.getElementById('result').textContent='Сохранено';};
