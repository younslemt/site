(() => {
  'use strict';
  for (const root of document.querySelectorAll('[data-review-carousel]')) {
    const slides=[...root.querySelectorAll('.review-card')];
    const controls=root.querySelector('.mym-review-controls'), counter=root.querySelector('.review-counter');
    const pause=root.querySelector('.review-pause'), prev=root.querySelector('.review-prev'), next=root.querySelector('.review-next');
    if(slides.length<2||!controls||!pause||!prev||!next)return;
    const nl=document.documentElement.lang.startsWith('nl');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let active=0, stopped=reduced.matches, hovering=false, timer=null;
    function draw(index) {
      active=(index+slides.length)%slides.length;
      slides.forEach((s,i)=>s.hidden=i!==active);
      counter.textContent=(active+1)+' / '+slides.length;
    }
    function sync(){
      clearInterval(timer);timer=null;
      pause.textContent=stopped?(nl?'Afspelen':'Reprendre'):(nl?'Pauzeren':'Pause');
      if(!stopped&&!hovering&&!root.contains(document.activeElement)&&!document.hidden)timer=setInterval(()=>draw(active+1),6500);
    }
    prev.addEventListener('click',()=>{draw(active-1);stopped=true;sync();});
    next.addEventListener('click',()=>{draw(active+1);stopped=true;sync();});
    pause.addEventListener('click',()=>{stopped=!stopped;sync();});
    root.addEventListener('mouseenter',()=>{hovering=true;sync();});
    root.addEventListener('mouseleave',()=>{hovering=false;sync();});
    root.addEventListener('focusin',sync);
    root.addEventListener('focusout',()=>setTimeout(sync,0));
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener?.('change',()=>{if(reduced.matches)stopped=true;sync();});
    draw(0);controls.hidden=false;sync();
  }
})();
