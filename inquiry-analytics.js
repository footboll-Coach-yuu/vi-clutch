/* Measure contact intent only after the visitor allows analytics. Never send inquiry text. */
(()=>{
 'use strict';
 function allowed(){try{const c=JSON.parse(localStorage.getItem('viclutch-analytics-choice-v1'));return c?.value==='allow'&&c.expires>Date.now()&&typeof window.gtag==='function'&&!window['ga-disable-G-0CXF3C6QQK']}catch{return false}}
 function track(name,parameters){if(allowed())window.gtag('event',name,parameters)}
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');if(!link)return;
  let url;try{url=new URL(link.href)}catch{return}
  if(!['https:','http:'].includes(url.protocol))return;
  const method=['instagram.com','www.instagram.com'].includes(url.hostname)?'instagram':url.hostname==='lin.ee'?'line':null;
  if(!method)return;
  const area=link.closest('section[id]')?.id||(link.closest('header')?'header':link.closest('.fixed-menu')?'mobile_menu':'footer');
  track(method==='instagram'?'instagram_click':'line_click',{contact_method:method,button_location:area,lesson_page:location.pathname.split('/').pop()||'index.html'});
 });
 document.addEventListener('viclutch-inquiry-copied',()=>track('inquiry_copy',{lesson_page:location.pathname.split('/').pop()||'index.html'}));
})();
