{
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motion)document.documentElement.classList.add('anim');
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=(cls,d,vb)=>`<svg class="${cls}" viewBox="${vb}" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`;

// 1. Headline writes itself in, letter by letter, then a scribble underline draws
const h1=document.querySelector('h1');
if(h1){
  const label=h1.textContent;
  let i=0;
  for(const n of [...h1.childNodes]){
    if(n.nodeType!==3)continue;
    const f=document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(w=>{
      if(!w)return;
      if(/^\s+$/.test(w)){f.append(' ');return;}
      const word=document.createElement('span');word.style.whiteSpace='nowrap';word.setAttribute('aria-hidden','true');
      for(const ch of w){const s=document.createElement('span');s.className='hw-l';s.style.setProperty('--i',i++);s.textContent=ch;word.append(s);}
      f.append(word);
    });
    n.replaceWith(f);
  }
  h1.setAttribute('aria-label',label);
  h1.insertAdjacentHTML('afterend',svg('scribble','M4 18 C 80 4, 160 26, 240 14 S 400 4, 480 16 S 600 24, 636 10','0 0 640 28'));
  const sc=h1.nextElementSibling;sc.style.setProperty('--d',(i*45+250)+'ms');
  if(getComputedStyle(h1).textAlign!=='center')sc.style.marginLeft='0';
}

// 2. Wobbly pills and buttons
$$('nav a, .navlinks a, button, a[style*="border-radius:999px"]').forEach(e=>e.classList.add('wob'));

// 3. Polaroid drop for the portrait
$$('img[src*="anushka"]').forEach(img=>{const p=img.parentElement;if(parseInt(p.style.width)>100)p.classList.add('polaroid');});

// 5. Project cards lift, with a handwritten "view project" note
$$('a.g12, div.g12[data-cat], [data-cat], #work > div.g12').forEach(c=>{
  c.classList.add('card');
  if(c.tagName==='A'){const ps=c.querySelectorAll('p');const h=ps[ps.length-1];if(h&&!c.querySelector('.peek'))h.insertAdjacentHTML('afterend','<span class="peek">view project →</span>');}
});

// 6. Doodles beside section headings
const doodles=['M12 2 L14.5 9 L22 9 L16 13.5 L18.5 21 L12 16.5 L5.5 21 L8 13.5 L2 9 L9.5 9 Z','M2 12 C 6 4, 10 20, 14 12 S 20 6, 22 10','M2 12 H20 M14 6 L20 12 L14 18'];
$$('h2').forEach((h,k)=>{if(h.classList.contains('hxl'))return;h.insertAdjacentHTML('beforeend',svg('doodle',doodles[k%3],'0 0 24 24'));});

if(motion){
  // 4. Scroll reveal: sections and cards rise in, each from a slight tilt
  const first=document.querySelector('section');
  const items=[...$$('section').filter(s=>s!==first&&!s.querySelector('.card')),...$$('.card')];
  items.forEach((e,k)=>{e.classList.add('rv');e.style.setProperty('--r',(k%2?1.5:-1.5)+'deg');});
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:0,rootMargin:'0px 0px -40px 0px'});
  items.forEach(e=>io.observe(e));
  const dio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');dio.unobserve(x.target);}}),{threshold:1});
  $$('.doodle').forEach(d=>dio.observe(d));

  // 7. Paper-flip page transition between the site's own pages
  const flip=document.createElement('div');flip.id='flip';flip.className='open';document.body.append(flip);
  addEventListener('pageshow',e=>{if(e.persisted)flip.className='';});
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
    const h=a.getAttribute('href');
    if(!/^[a-z-]+\.html(#.*)?$/.test(h))return;
    e.preventDefault();flip.className='';void flip.offsetWidth;flip.className='cover';
    setTimeout(()=>{location.href=h;},380);
  });
}

// 8. Sticky note flap and paper-plane send button
$$('div[style*="#FFE27A"]').forEach(d=>d.classList.add('sticky'));
$$('form button[type="submit"]').forEach(b=>{
  b.insertAdjacentHTML('beforeend','<svg class="plane" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 11 L22 3 L15 21 L11 13 Z M11 13 L22 3" fill="none" stroke="#F7F5F0" stroke-width="1.8" stroke-linejoin="round"/></svg>');
  b.form.addEventListener('submit',()=>{b.classList.remove('fly');void b.offsetWidth;b.classList.add('fly');});
});
}
