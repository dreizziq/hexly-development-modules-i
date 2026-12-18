chrome.runtime.onMessage.addListener((msg,sender,reply)=>{
  if(msg.type!=='notes') return;
  (async()=>{const key='notes:'+new URL(msg.url||sender.tab.url).hostname;const data=await chrome.storage.local.get(key);
    if(msg.note){const notes=data[key]||[];notes.unshift({text:msg.note,date:Date.now()});await chrome.storage.local.set({[key]:notes.slice(0,100)});reply(notes);}
    else reply(data[key]||[]);
  })().catch(e=>reply({error:e.message}));return true;
});
