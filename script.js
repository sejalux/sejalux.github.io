const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = isOpen ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) { menuButton.textContent = '☰'; menuButton.setAttribute('aria-label', 'Open navigation'); }
}));
document.querySelector('#year').textContent = new Date().getFullYear();

// Close mobile navigation on Escape, outside tap, or a return to desktop.
(()=>{const button=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');if(!button||!nav)return;nav.id=nav.id||'main-navigation';button.setAttribute('aria-controls',nav.id);function close(){if(nav.classList.contains('open'))button.click();}button.addEventListener('click',()=>button.setAttribute('aria-label',nav.classList.contains('open')?'Close navigation':'Open navigation'));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();button.focus();}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!button.contains(e.target))close();});nav.addEventListener('click',e=>{if(e.target.closest('a'))button.setAttribute('aria-label','Open navigation');});matchMedia('(min-width:701px)').addEventListener('change',e=>{if(e.matches)close();});})();

// Seamless, manually scrollable company strip with interaction and reduced-motion support.
(()=>{
  const strip=document.querySelector('.brand-strip'), track=strip?.querySelector('.brand-grid');
  if(!strip||!track)return;
  const originals=[...track.children], reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduced.matches, hover=false, focus=false, touching=false, visible=true, last=0, position=0, resumeAt=0;
  const copies=originals.map(item=>{const copy=item.cloneNode(true);copy.setAttribute('aria-hidden','true');copy.tabIndex=-1;track.append(copy);return copy;});
  const cycle=()=>copies[0].offsetLeft-originals[0].offsetLeft;
  reduced.addEventListener('change',e=>{paused=e.matches;});
  strip.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true;});
  strip.addEventListener('pointerleave',()=>{hover=false;touching=false;});
  strip.addEventListener('pointerdown',()=>{touching=true;});
  window.addEventListener('pointerup',()=>{if(touching){touching=false;resumeAt=performance.now()+1800;}});
  window.addEventListener('pointercancel',()=>{touching=false;resumeAt=performance.now()+1800;});
  strip.addEventListener('wheel',()=>{resumeAt=performance.now()+1800;},{passive:true});
  strip.addEventListener('focusin',()=>{focus=true;});
  strip.addEventListener('focusout',e=>{focus=strip.contains(e.relatedTarget);});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;}).observe(strip);
  function frame(now){
    const dt=Math.min(now-last,50);last=now;
    if(paused||hover||focus||touching||!visible||document.hidden||now<resumeAt){position=strip.scrollLeft;}
    else{const length=cycle();if(length>0){position+=dt*.035;if(position>=length)position%=length;strip.scrollLeft=position;}}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
