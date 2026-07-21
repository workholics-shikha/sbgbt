const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reducedMotion){
  const parallaxCards=[...document.querySelectorAll('.parallax-card')];
  let pointerX=0;
  let pointerY=0;
  let pointerFrame=0;
  const renderParallax=()=>{
    const x=pointerX/window.innerWidth-.5;
    const y=pointerY/window.innerHeight-.5;
    parallaxCards.forEach((card,index)=>{
      const strength=index?10:5;
      card.style.transform=`translate3d(${x*strength}px,${y*strength}px,0) rotate(${x*(index?2:1)}deg)`;
    });
    pointerFrame=0;
  };
  if(parallaxCards.length){
    document.addEventListener('pointermove',event=>{
      pointerX=event.clientX;
      pointerY=event.clientY;
      if(!pointerFrame) pointerFrame=requestAnimationFrame(renderParallax);
    },{passive:true});
  }
  document.querySelectorAll('.tilt-card').forEach(card=>{
    let tiltFrame=0;
    let nextTransform='';
    card.addEventListener('pointermove',event=>{
      const rect=card.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
      nextTransform=`perspective(900px) rotateX(${-y*5}deg) rotateY(${x*6}deg) scale(1.015)`;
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
