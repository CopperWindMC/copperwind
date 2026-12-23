const btn=document.querySelector('#get'),msg=document.querySelector('#status');
btn.onclick=async()=>{
 btn.disabled=true;
 try{
 const parts=[];
 for(let i=0;i<2;i++){
 msg.textContent='Загрузка лаунчера · часть '+(i+1)+' из 2';
 const res=await fetch('updates/cw191-'+i+'.part');
 if(!res.ok) throw Error();
 parts.push(await res.arrayBuffer());
 }
 msg.textContent='Проверяем файл…';
 const file=new Blob(parts,{type:'application/octet-stream'});
 const sum=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
 if(Array.from(new Uint8Array(sum),x=>x.toString(16).padStart(2,'0')).join('')!==document.querySelector('#hash').textContent)throw Error();
 const a=document.createElement('a');
 a.href=URL.createObjectURL(file);
 a.download='CopperWind-1.9.1.exe';
 document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href),90000);
 msg.textContent='Файл проверен. Посмотри загрузки браузера.';
 }catch{msg.textContent='Не удалось загрузить и проверить файл. Попробуй ещё раз.'}
 finally{btn.disabled=false}
};
