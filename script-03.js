
(()=>{'use strict';
 const root=document.getElementById('main'), header=document.querySelector('header'), menu=document.getElementById('menu'), nav=document.getElementById('navigation');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const shortcuts=document.createElement('nav'); shortcuts.className='wsa-page-shortcuts';shortcuts.setAttribute('aria-label','Quick page navigation');
 shortcuts.innerHTML='<a href="/">Home</a><a href="/booking/">Studio</a><a href="/wraya/">One</a><a href="/features/">Features</a><a href="/experience/">Demos</a><a href="/pricing/">Pricing</a>';
 header.append(shortcuts);menu.textContent='All pages ☰';
 // Measure the complete sticky header, including shortcuts and text wrapping.
 const syncAnchorOffset=()=>document.documentElement.style.setProperty('--wsa-anchor-offset',`${Math.ceil(header.getBoundingClientRect().height)+16}px`);
 syncAnchorOffset();if('ResizeObserver' in window)new ResizeObserver(syncAnchorOffset).observe(header);else window.addEventListener('resize',syncAnchorOffset,{passive:true});
 // Native fragment navigation is retained; settle initial deep links after fonts/layout load.
 const initialFragment=location.hash;
 if(initialFragment)window.addEventListener('load',()=>{if(location.hash!==initialFragment)return;syncAnchorOffset();let target;try{target=document.getElementById(decodeURIComponent(initialFragment.slice(1)))}catch{return}if(target){const top=target.getBoundingClientRect().top;if(top>=-2&&top<header.getBoundingClientRect().bottom+8)target.scrollIntoView({block:'start',behavior:'instant'})}},{once:true});

 const routeName=()=>document.documentElement.dataset.page||'home';
 let observer, previousRoute=(()=>{try{const u=new URL(document.referrer);return u.origin===location.origin&&u.pathname!==location.pathname?"prior-route":null}catch{return null}})(), initialY=0;
 function stop(){observer?.disconnect();root.querySelectorAll('.wsa-scroll-arrive,.wsa-chapter-enter,.wsa-route-glint').forEach(e=>e.classList.remove('wsa-scroll-arrive','wsa-chapter-enter','wsa-route-glint'));}
 function refresh(){stop();const name=current;const changed=previousRoute!==null&&name!==previousRoute;previousRoute=name;initialY=window.scrollY;shortcuts.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===({home:'/',wraya:'/wraya/',booking:'/booking/',features:'/features/',experience:'/experience/',pricing:'/pricing/'}[name]))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const chapters=[...root.querySelectorAll(':scope > .rise > .section,:scope > .rise > .cta')];chapters.forEach(e=>e.classList.add('wsa-chapter'));
 if(reduced.matches)return;
 // The content is never animated on entry. Only the decorative navigation seam moves.
 if(changed)root.querySelector(':scope > .rise')?.classList.add('wsa-route-glint');
 if(!('IntersectionObserver' in window))return;
 observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const e=entry.target;observer.unobserve(e);if(Math.abs(window.scrollY-initialY)<24)return;if(e.classList.contains('wsa-chapter'))e.classList.add('wsa-chapter-enter');else e.classList.add('wsa-scroll-arrive');});},{rootMargin:'0px 0px -6% 0px',threshold:0});
 const belowFold=e=>e.getBoundingClientRect().top>=window.innerHeight;
 chapters.forEach(section=>{if(belowFold(section))observer.observe(section);const targets=[...section.querySelectorAll(':scope > .wrap > .center:first-child > .eyebrow,:scope > .wrap > .center:first-child > h2,:scope > .wrap > .center:first-child > p,:scope > .wrap > .split > div,:scope > .wrap > .cards > .card,.feature-row > .feature-content,.feature-row > .feature-visual,.timeline > .item,:scope > .wrap > .founder-editorial > div,:scope > .wrap > h2')];
 targets.filter(belowFold).forEach(e=>observer.observe(e));});}
 root.addEventListener('animationend',e=>{if(e.animationName==='wsa-scroll-soften')e.target.classList.remove('wsa-scroll-arrive');if(e.animationName==='wsa-route-seam')e.target.classList.remove('wsa-route-glint');});
 // Observe actual route replacement, not every interaction inside product demos.
 new MutationObserver(refresh).observe(root,{childList:true});
 shortcuts.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')});
 if(reduced.addEventListener)reduced.addEventListener('change',()=>{if(reduced.matches)stop();else refresh()});else if(reduced.addListener)reduced.addListener(()=>{if(reduced.matches)stop();else refresh()});
 refresh();
})();
