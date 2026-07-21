const pageReducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!pageReducedMotion){
  const motionPhotos=[...document.querySelectorAll('.motion-photo')];
  let pointerX=0;
  let pointerY=0;
  let pointerFrame=0;
  const renderMotionPhotos=()=>{
    const x=pointerX/window.innerWidth-.5;
    const y=pointerY/window.innerHeight-.5;
    motionPhotos.forEach((item,index)=>{
      const strength=index%2?7:4;
      item.style.transform=`translate3d(${x*strength}px,${y*strength}px,0)`;
    });
    pointerFrame=0;
  };
  if(motionPhotos.length){
    document.addEventListener('pointermove',event=>{
      pointerX=event.clientX;
      pointerY=event.clientY;
      if(!pointerFrame) pointerFrame=requestAnimationFrame(renderMotionPhotos);
    },{passive:true});
  }
  document.querySelectorAll('.tilt-card').forEach(card=>{
    let tiltFrame=0;
    let nextTransform='';
    card.addEventListener('pointermove',event=>{
      const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
      nextTransform=`perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg) scale(1.01)`;
      if(!tiltFrame){
        tiltFrame=requestAnimationFrame(()=>{
          card.style.transform=nextTransform;
          tiltFrame=0;
        });
      }
    },{passive:true});
    card.addEventListener('pointerleave',()=>{
      nextTransform='';
      if(tiltFrame) cancelAnimationFrame(tiltFrame);
      tiltFrame=0;
      card.style.transform='';
    });
  });
}
document.querySelectorAll('.program-tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.program-tab').forEach(item=>item.classList.remove('active'));tab.classList.add('active');const filter=tab.dataset.programFilter;document.querySelectorAll('[data-program]').forEach(item=>item.hidden=filter!=='all'&&item.dataset.program!==filter)}));
document.querySelectorAll('.faq-item button').forEach(button=>button.addEventListener('click',()=>{const item=button.closest('.faq-item'),open=item.classList.toggle('open');button.setAttribute('aria-expanded',String(open))}));
document.querySelectorAll('.page-form').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();form.innerHTML=`<div class="form-success">${form.dataset.success}</div>`}));

const initiativeLinks={education:'education.html',women:'women-empowerment.html',village:'smart-village.html',environment:'environment.html'};
document.querySelectorAll('a[href^="programs.html#"]').forEach(link=>{const key=link.getAttribute('href').split('#')[1];if(initiativeLinks[key])link.href=initiativeLinks[key]});
const featurePages=['education.html','women-empowerment.html','smart-village.html','panchayati-raj.html','environment.html','health.html'];
document.querySelectorAll('.program-feature').forEach((article,index)=>{if(featurePages[index])article.querySelector('div')?.insertAdjacentHTML('beforeend',`<a class="text-link dark" href="${featurePages[index]}">पूरा विवरण पढ़ें <span>↗</span></a>`)});
const miniPages=['financial-literacy.html','modern-farming.html','social-awareness.html','youth-development.html'];
document.querySelectorAll('.mini-program-grid article').forEach((article,index)=>{if(miniPages[index])article.insertAdjacentHTML('beforeend',`<a href="${miniPages[index]}" style="color:#d5e85d;font-size:11px;font-weight:700">पूरा विवरण ↗</a>`)});
document.querySelectorAll('.stories-head a').forEach(link=>{link.href='success-stories.html';link.innerHTML='सभी कहानियाँ <span>↗</span>'});
