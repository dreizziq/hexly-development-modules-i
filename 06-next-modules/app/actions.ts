"use server";
export async function saveMessage(formData:FormData){"use server"; const text=String(formData.get("message")||"").trim(); if(!text) return; console.log("Получено сообщение:",text);}
