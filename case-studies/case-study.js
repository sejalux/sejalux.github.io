document.querySelectorAll('.demo-button').forEach(button=>{button.addEventListener('click',()=>{const note=button.parentElement.querySelector('.toggle-copy');const open=note.hidden;note.hidden=!open;button.querySelector('span').textContent=open?'−':'＋';button.setAttribute('aria-expanded',String(open));});});
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰';}));
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
// Track the full scrollable case study, including dynamic gallery expansion.
(()=>{const bar=document.querySelector('.case-reading-progress');if(!bar)return;const fill=bar.firstElementChild||bar.appendChild(document.createElement("span"));fill.setAttribute("aria-hidden","true");let queued=false;function update(){queued=false;const root=document.scrollingElement||document.documentElement;const max=root.scrollHeight-root.clientHeight;const progress=max>0?Math.min(1,Math.max(0,root.scrollTop/max)):0;fill.style.transform=`scaleX(${progress})`;bar.setAttribute('aria-valuenow',String(Math.round(progress*100)));}function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);window.addEventListener('load',schedule);window.addEventListener('pageshow',schedule);if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);update();})();

// Close mobile navigation on Escape, outside tap, or a return to desktop.
(()=>{const button=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');if(!button||!nav)return;nav.id=nav.id||'main-navigation';button.setAttribute('aria-controls',nav.id);function close(){if(nav.classList.contains('open'))button.click();}button.addEventListener('click',()=>button.setAttribute('aria-label',nav.classList.contains('open')?'Close navigation':'Open navigation'));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();button.focus();}});document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!button.contains(e.target))close();});nav.addEventListener('click',e=>{if(e.target.closest('a'))button.setAttribute('aria-label','Open navigation');});matchMedia('(min-width:701px)').addEventListener('change',e=>{if(e.matches)close();});})();

// Reveal the story menu only after the snapshot has left the viewport.
(()=>{const sidebar=document.querySelector('.story-sidebar'),snapshot=document.querySelector('#overview');if(!sidebar||!snapshot)return;const links=[...sidebar.querySelectorAll('nav a')],targets=links.map(a=>document.getElementById(a.hash.slice(1))),details=sidebar.querySelector('details'),mobile=matchMedia('(max-width:900px)');function mode(){details.open=!mobile.matches;}mode();mobile.addEventListener('change',mode);let queued=false;function update(){queued=false;const visible=snapshot.getBoundingClientRect().bottom<=4;sidebar.classList.toggle('is-visible',visible);sidebar.inert=!visible;let active=0;targets.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<=Math.max(80,innerHeight*.22))active=i;});links.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}links.forEach(a=>a.addEventListener('click',()=>{if(mobile.matches)details.open=false;}));addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('load',schedule);update();})();

/* Use intrinsic proportions to limit width only when the image would exceed the viewport. */
(() => {
  function fitEvidence(img) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    img.style.setProperty('--evidence-ratio', img.naturalWidth / img.naturalHeight);
    img.classList.add('viewport-evidence');
  }
  function initEvidence() {
    document.querySelectorAll('.story-content img').forEach(img => {
      if (img.closest('.rev-explorer, dialog, .story-sidebar')) return;
      img.addEventListener('load', () => fitEvidence(img));
      fitEvidence(img);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initEvidence);
  else initEvidence();
})();
