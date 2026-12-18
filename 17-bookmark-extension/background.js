import {entries,save} from './utils/storage.js';
async function badge(){const rows=await entries(), opt=await chrome.storage.sync.get({color:'#2563eb'});await chrome.action.setBadgeText({text:rows.length?String(rows.length):''});await chrome.action.setBadgeBackgroundColor({color:opt.color});}
chrome.runtime.onInstalled.addListener(async()=>{await chrome.contextMenus.removeAll();chrome.contextMenus.create({id:'quote',title:'Сохранить цитату',contexts:['selection']});chrome.contextMenus.create({id:'page',title:'Сохранить страницу',contexts:['page']});await badge();});
chrome.contextMenus.onClicked.addListener((info,tab)=>save({url:tab.url,title:tab.title,quote:info.menuItemId==='quote'?info.selectionText:''}));
chrome.commands.onCommand.addListener(async cmd=>{if(cmd==='save-page'){const [tab]=await chrome.tabs.query({active:true,currentWindow:true});if(tab?.url) await save({url:tab.url,title:tab.title});}});
chrome.storage.onChanged.addListener(()=>badge());
