// Shared behaviour: reveal on scroll, active section link, toast for pages not transferred yet
(function(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));
  const links=[...document.querySelectorAll('.bar .sections a[href^="#"]')];
  const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if(secs.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>so.observe(s))}
  // the top bar hides while scrolling down and comes back on any scroll up
  let lastY=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-lastY)<6)return;document.body.classList.toggle('bar-hidden',y>lastY&&y>140);lastY=y},{passive:true});
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){const c=document.createElement('i');c.className='cur';document.body.appendChild(c);document.documentElement.classList.add('has-cur');
    addEventListener('mousemove',e=>{c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.style.opacity=1;c.classList.toggle('big',!!e.target.closest('a,button,[data-click]'))},{passive:true});
    document.addEventListener('mouseleave',()=>c.style.opacity=0)}
  let toast=document.querySelector('.toast');
  document.addEventListener('click',e=>{const a=e.target.closest('a[data-soon]');if(!a)return;e.preventDefault();if(!toast){toast=document.createElement('div');toast.className='toast';document.body.appendChild(toast)}toast.textContent=a.dataset.soon;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),2200)});
})();
