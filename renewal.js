/* Background photo slideshow: no animation when reduced motion is enabled. */
(()=>{
 const media=matchMedia('(prefers-reduced-motion: reduce)'),photos=[...document.querySelectorAll('.renew-photo')],label=document.querySelector('.renew-index span'),button=document.getElementById('renew-pause');
 if(!photos.length||!button)return;
 let index=0,paused=media.matches,timer;
 function render(){photos.forEach((photo,i)=>photo.classList.toggle('active',i===index));label.textContent=String(index+1).padStart(2,'0');button.textContent=paused?'▶':'Ⅱ';button.setAttribute('aria-label',paused?'スライドを再生':'スライドを一時停止');button.disabled=media.matches;}
 function schedule(){clearInterval(timer);if(!paused&&!media.matches)timer=setInterval(()=>{if(document.hidden)return;index=(index+1)%photos.length;render()},5000)}
 button.addEventListener('click',()=>{paused=!paused;render();schedule()});media.addEventListener('change',()=>{paused=media.matches;render();schedule()});render();schedule();
})();
