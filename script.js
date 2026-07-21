const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); }}), {threshold:.14});
reveals.forEach(el => observer.observe(el));

const counters = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => entries.forEach(entry => { if(!entry.isIntersecting) return; const el=entry.target; const target=+el.dataset.count; const start=performance.now(); const duration=1150; const tick=(now)=>{const p=Math.min((now-start)/duration,1); el.textContent=Math.floor(target*(1-Math.pow(1-p,3))); if(p<1)requestAnimationFrame(tick);}; requestAnimationFrame(tick); countObserver.unobserve(el); }),{threshold:.7});
counters.forEach(el=>countObserver.observe(el));

const modal = document.querySelector('.donation-modal');
if (modal) {
  const openDonation = () => {modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'};
  const closeDonation = () => {modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); document.body.style.overflow=''};
  document.querySelectorAll('[data-open-donate]').forEach(button=>button.addEventListener('click',openDonation));
  document.querySelectorAll('[data-close-donate]').forEach(button=>button.addEventListener('click',closeDonation));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDonation()});
  const input=document.querySelector('#donation-input');
  document.querySelectorAll('.amount').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.amount').forEach(item=>item.classList.remove('active'));button.classList.add('active');if(button.dataset.amount!=='other')input.value=button.dataset.amount;else{input.value='';input.focus()}}));
  document.querySelector('.donate-submit').addEventListener('click',()=>{const value=input.value||'your'; document.querySelector('.modal').innerHTML=`<button class="modal-close" data-close-donate aria-label="Close donation form">×</button><p class="eyebrow"><span></span> Thank you</p><h2>Your care is <i>on its way.</i></h2><p style="line-height:1.65;color:#486258">Thank you for choosing to give ₹${value}. In a live campaign, this is where the secure checkout would begin.</p><button class="button button-primary" data-close-donate style="margin-top:20px">Keep exploring <span>↗</span></button>`;document.querySelectorAll('[data-close-donate]').forEach(button=>button.addEventListener('click',closeDonation));});
}
const cursorGlow = document.querySelector('.cursor-glow');
const reducedMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
if (cursorGlow && !reducedMotion) {
  let glowX = window.innerWidth / 2;
  let glowY = window.innerHeight / 2;
  let glowFrame = 0;
  const renderGlow = () => {
    cursorGlow.style.transform = `translate3d(${glowX - 150}px,${glowY - 150}px,0)`;
    glowFrame = 0;
  };
  document.addEventListener('mousemove', event => {
    glowX = event.clientX;
    glowY = event.clientY;
    if (!glowFrame) glowFrame = requestAnimationFrame(renderGlow);
  }, { passive: true });
}

// Branded animated cursor — desktop pointers only.
if (window.matchMedia('(pointer:fine)').matches && !reducedMotion) {
  document.head.insertAdjacentHTML('beforeend', `<style>body,body a,body button,body input,body select,body textarea{cursor:none!important}.site-cursor-dot,.site-cursor-ring{position:fixed;top:0;left:0;pointer-events:none;z-index:9999;opacity:0;will-change:transform;transition:opacity .2s,width .25s,height .25s,background-color .25s,border-color .25s}.cursor-ready .site-cursor-dot,.cursor-ready .site-cursor-ring{opacity:1}.site-cursor-dot{width:7px;height:7px;border-radius:50%;background:var(--orange);box-shadow:0 0 0 4px rgba(240,90,49,.13)}.site-cursor-ring{width:34px;height:34px;border:1px solid rgba(24,58,49,.7);border-radius:50%;display:grid;place-items:center}.site-cursor-ring:after{content:'';position:absolute;width:5px;height:5px;border-radius:50%;background:var(--lime);right:-2px;top:4px;animation:cursorOrbit 2.2s linear infinite}.site-cursor-ring i{font:700 0/1 var(--mono);color:var(--ink);font-style:normal;opacity:0;transition:font-size .2s,opacity .2s}.site-cursor-ring.is-active{width:66px;height:66px;background:rgba(213,232,93,.88);border-color:var(--orange);backdrop-filter:blur(2px)}.site-cursor-ring.is-active i{font-size:8px;opacity:1}.site-cursor-ring.is-clicking{width:25px;height:25px;background:var(--orange)}.site-cursor-ring.is-clicking i{opacity:0}@keyframes cursorOrbit{to{transform:rotate(360deg) translateX(13px) rotate(-360deg)}}</style>`);
  const cursorDot = document.createElement('span');
  const cursorRing = document.createElement('span');
  cursorDot.className = 'site-cursor-dot';
  cursorRing.className = 'site-cursor-ring';
  cursorRing.innerHTML = '<i>देखें</i>';
  document.body.append(cursorDot, cursorRing);

  let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;
  const renderCursor = () => {
    ringX += (mouseX - ringX) * .16;
    ringY += (mouseY - ringY) * .16;
    cursorDot.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%)`;
    cursorRing.style.transform = `translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
    requestAnimationFrame(renderCursor);
  };
  document.addEventListener('mousemove', event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    document.body.classList.add('cursor-ready');
  });
  document.addEventListener('mouseover', event => {
    const interactive = event.target.closest('a,button,input,select,textarea,.video-thumbnail,[role="button"]');
    cursorRing.classList.toggle('is-active', Boolean(interactive));
  });
  document.addEventListener('mousedown', () => cursorRing.classList.add('is-clicking'));
  document.addEventListener('mouseup', () => cursorRing.classList.remove('is-clicking'));
  document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-ready'));
  document.addEventListener('mouseenter', () => document.body.classList.add('cursor-ready'));
  renderCursor();
}

// SBGBT content layer — based on the public information published by Soch Badlo Gaon Badlo Team.
const set = (selector, html) => { const el = document.querySelector(selector); if (el) el.innerHTML = html; };
document.title = document.title.replace(/Kindred|kindred/gi, 'SBGBT');
document.querySelectorAll('.brand').forEach(brand => brand.innerHTML = '<span class="brand-mark">S</span><span>SBGBT<em>.</em></span>');
document.querySelectorAll('.nav-donate').forEach(button => { button.innerHTML='सदस्य बनें <span>↗</span>'; button.removeAttribute('data-open-donate'); if(button.tagName==='A') button.href='volunteer.html'; else button.addEventListener('click',()=>{ location.href='volunteer.html'; }); });
document.querySelector('.donation-modal')?.remove();
document.querySelectorAll('nav').forEach(nav => nav.innerHTML = '<a href="index.html">होम</a><a href="about.html">हमारे बारे में</a><a href="programs.html">हमारे कार्य</a><a href="index.html#stories">सफलता की कहानी</a><a href="uthan-patrika.html">उत्थान पत्रिका</a><a href="resources.html">गैलरी</a><div class="nav-dropdown"><button>मीडिया कॉर्नर <span>⌄</span></button><div class="dropdown-panel"><a href="resources.html">जागरूकता लेख</a><a href="resources.html">प्रिंट मीडिया</a><a href="resources.html">इलेक्ट्रॉनिक मीडिया</a></div></div><div class="nav-dropdown"><button>संपर्क <span>⌄</span></button><div class="dropdown-panel"><a href="contact.html">सामान्य जानकारी</a><a href="contact.html">CSR पार्टनरशिप</a><a href="volunteer.html">सदस्य बनें</a></div></div><div class="nav-dropdown"><button>रजिस्ट्रेशन <span>⌄</span></button><div class="dropdown-panel"><a href="resources.html">प्रतिभा सम्मान समागम</a><a href="resources.html">उत्थान कोचिंग</a><a href="resources.html">शिक्षा पाओ-ज्ञान बढ़ाओ</a></div></div><div class="nav-dropdown"><button>लॉगिन करें <span>⌄</span></button><div class="dropdown-panel"><a href="https://www.sbgbteam.com" target="_blank" rel="noreferrer">SBGBT सदस्य लॉगिन</a><a href="https://www.sbgbteam.com" target="_blank" rel="noreferrer">कोचिंग लॉगिन</a></div></div>');
document.querySelectorAll('a[href="index.html#stories"]').forEach(link=>link.href='success-stories.html');
const mediaPageLinks = {'जागरूकता लेख':'awareness-articles.html','प्रिंट मीडिया':'print-media.html','इलेक्ट्रॉनिक मीडिया':'electronic-media.html'};
document.querySelectorAll('.dropdown-panel a').forEach(link=>{const label=link.textContent.trim();if(mediaPageLinks[label])link.href=mediaPageLinks[label];});
document.head.insertAdjacentHTML('beforeend', '<style>@media(min-width:801px){header{padding:0 2.5vw}header nav{margin-left:20px;gap:17px;align-items:center}header nav>a,header nav button{font-size:11px;white-space:nowrap}.nav-dropdown{position:relative}.nav-dropdown button{font:600 11px var(--sans);color:var(--ink);border:0;background:none;padding:8px 0;cursor:pointer}.nav-dropdown button span{font-size:14px}.dropdown-panel{position:absolute;top:31px;left:-16px;min-width:180px;padding:12px 0;background:var(--cream);box-shadow:0 13px 25px rgba(24,58,49,.16);display:none;z-index:40}.nav-dropdown:hover .dropdown-panel,.nav-dropdown:focus-within .dropdown-panel{display:block}.dropdown-panel a{display:block;padding:9px 16px;color:var(--ink);text-decoration:none;font-size:11px;white-space:nowrap}.dropdown-panel a:hover{background:var(--lime)}}@media(max-width:800px){header{position:relative}header nav{display:none;position:absolute;top:69px;left:0;right:0;background:#f7f2e9;border-bottom:1px solid rgba(24,58,49,.18);padding:18px 25px 23px;z-index:30;box-shadow:0 12px 25px rgba(24,58,49,.1)}header nav.is-open{display:flex;flex-direction:column;gap:16px}header nav a,header nav button{font-size:15px}.nav-dropdown button{border:0;background:transparent;color:var(--ink);font-weight:600;padding:0;cursor:pointer}.dropdown-panel{display:none;padding:10px 0 0 14px}.nav-dropdown.open .dropdown-panel{display:flex;flex-direction:column;gap:10px}.dropdown-panel a{font-size:13px;color:#486258;text-decoration:none}.menu-toggle{display:grid!important;gap:5px;cursor:pointer}.menu-toggle.is-open span:first-child{transform:translateY(3.5px) rotate(45deg)}.menu-toggle.is-open span:last-child{transform:translateY(-3.5px) rotate(-45deg)}}@media(min-width:801px){header .menu-toggle{display:none!important}}</style>');
document.querySelectorAll('header').forEach(header => { let toggle=header.querySelector('.menu-toggle'); if(!toggle){toggle=document.createElement('button');toggle.className='menu-toggle';toggle.setAttribute('aria-label','मेनू खोलें');toggle.setAttribute('aria-expanded','false');toggle.innerHTML='<span></span><span></span>';header.appendChild(toggle);} const menu=header.querySelector('nav');toggle.addEventListener('click',()=>{const open=menu.classList.toggle('is-open');toggle.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));}); });
document.querySelectorAll('.nav-dropdown>button').forEach(button=>button.addEventListener('click',()=>{ if(window.innerWidth<=800) button.parentElement.classList.toggle('open'); }));
document.head.insertAdjacentHTML('beforeend', '<style>header nav>a.active-menu,header .nav-dropdown.active-menu>button{color:#f05a31!important;position:relative}header nav>a.active-menu:after,header .nav-dropdown.active-menu>button:after{content:"";position:absolute;left:0;right:0;bottom:-8px;height:2px;background:#f05a31}@media(max-width:800px){header nav>a.active-menu:after,header .nav-dropdown.active-menu>button:after{bottom:-5px}}</style>');
const currentPage = location.pathname.split('/').pop() || 'index.html';
const activeMenuMap = { 'index.html':'होम', 'about.html':'हमारे बारे में', 'programs.html':'हमारे कार्य', 'success-stories.html':'सफलता की कहानी', 'uthan-patrika.html':'उत्थान पत्रिका', 'resources.html':'गैलरी', 'awareness-articles.html':'मीडिया कॉर्नर', 'print-media.html':'मीडिया कॉर्नर', 'electronic-media.html':'मीडिया कॉर्नर', 'contact.html':'संपर्क', 'volunteer.html':'संपर्क' };
const initiativePageNames = ['education.html','women-empowerment.html','smart-village.html','panchayati-raj.html','environment.html','health.html','financial-literacy.html','modern-farming.html','social-awareness.html','youth-development.html'];
const activeMenuLabel = initiativePageNames.includes(currentPage) ? 'हमारे कार्य' : (activeMenuMap[currentPage] || 'होम');
document.querySelectorAll('header nav>a').forEach(link => { if (link.textContent.trim() === activeMenuLabel) link.classList.add('active-menu'); });
document.querySelectorAll('.nav-dropdown').forEach(item => { if (item.querySelector('button').textContent.trim().startsWith(activeMenuLabel)) { item.classList.add('active-menu'); item.querySelector('button').classList.add('active-menu'); } });
set('.topline', '<span>सोच बदलो · गाँव बदलो टीम</span><span class="topline-mid">◌ जनजागरूकता और सक्रिय जनसहभागिता</span><a href="programs.html">हमारे कार्य देखें <i>↗</i></a>');
document.querySelectorAll('.footer-top>p').forEach(el => el.textContent = 'नई सोच। नया गाँव।');
document.querySelectorAll('.footer-top>a:last-child').forEach(el => { el.href='mailto:sbgbteam@gmail.com'; el.textContent='sbgbteam@gmail.com ↗'; });
document.querySelectorAll('.footer-bottom p').forEach(el => el.textContent='© 2026 SBGBT · सोच बदलो गाँव बदलो टीम');

// Unified, information-rich footer for every page, including initiative detail pages.
const footerMarkup = `<div class="site-footer-main"><div class="site-footer-intro"><a class="brand footer-brand" href="index.html"><span class="brand-mark">S</span><span>SBGBT<em>.</em></span></a><p>जनजागरूकता और सक्रिय जनसहभागिता के माध्यम से जागरूक, शिक्षित, स्वच्छ और आत्मनिर्भर गाँवों की ओर एक साझा प्रयास।</p><a class="footer-join" href="volunteer.html">SBGBT सदस्य बनें <span>↗</span></a></div><div class="site-footer-column"><h3>महत्वपूर्ण लिंक</h3><a href="about.html">हमारे बारे में</a><a href="programs.html">हमारे कार्य</a><a href="success-stories.html">सफलता की कहानियाँ</a><a href="uthan-patrika.html">उत्थान पत्रिका</a><a href="resources.html">फोटो गैलरी</a></div><div class="site-footer-column"><h3>प्रमुख कार्य</h3><a href="education.html">ग्रामीण शिक्षा</a><a href="women-empowerment.html">महिला सशक्तिकरण</a><a href="smart-village.html">स्मार्ट विलेज</a><a href="environment.html">पर्यावरण संरक्षण</a><a href="health.html">जन स्वास्थ्य</a></div><div class="site-footer-column site-footer-contact"><h3>संपर्क करें</h3><a href="mailto:sbgbteam@gmail.com"><small>ईमेल</small>sbgbteam@gmail.com</a><a href="tel:+919314408609"><small>फोन</small>+91 9314408609</a><a href="https://www.sbgbteam.com" target="_blank" rel="noreferrer"><small>आधिकारिक वेबसाइट</small>www.sbgbteam.com</a></div></div><div class="site-footer-bottom"><p>© 2026 SBGBT · सोच बदलो गाँव बदलो टीम</p><p>नई सोच · नया उत्साह · नया गाँव</p><a href="#top" data-back-top>ऊपर जाएँ ↑</a></div>`;
let unifiedFooter = document.querySelector('footer');
if (!unifiedFooter) { unifiedFooter = document.createElement('footer'); document.body.appendChild(unifiedFooter); }
unifiedFooter.className = 'site-footer';
unifiedFooter.innerHTML = footerMarkup;
document.querySelectorAll('[data-back-top]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();window.scrollTo({top:0,behavior:'smooth'});}));
document.head.insertAdjacentHTML('beforeend', `<style>.site-footer{background:var(--ink);color:#e6eddf;padding:0}.site-footer-main{padding:70px 6vw 58px;display:grid;grid-template-columns:1.5fr repeat(3,1fr);gap:6vw}.site-footer-intro>p{max-width:370px;font-size:13px;line-height:1.7;color:#afc0b7;margin:25px 0}.site-footer-intro .footer-join{display:inline-block;color:var(--lime);font-size:12px;font-weight:700;text-decoration:none;border-bottom:1px solid var(--lime);padding-bottom:5px}.site-footer-column{display:flex;flex-direction:column;gap:12px}.site-footer-column h3{font:600 20px var(--serif);color:#fff;margin:4px 0 13px}.site-footer-column>a{font-size:11px;line-height:1.4;color:#bdcbc4;text-decoration:none;transition:color .2s,transform .2s}.site-footer-column>a:hover{color:var(--lime);transform:translateX(4px)}.site-footer-contact>a{margin-bottom:8px}.site-footer-contact small{display:block;color:var(--orange);font:8px var(--mono);letter-spacing:.08em;margin-bottom:4px}.site-footer-bottom{border-top:1px solid rgba(255,255,255,.16);padding:20px 6vw;display:flex;justify-content:space-between;align-items:center;font:9px var(--mono);letter-spacing:.05em}.site-footer-bottom p{margin:0}.site-footer-bottom p:nth-child(2){color:var(--lime)}.site-footer-bottom a{color:#e6eddf;text-decoration:none}@media(max-width:800px){.site-footer-main{grid-template-columns:1fr 1fr;padding:55px 25px 45px;gap:45px 25px}.site-footer-intro{grid-column:span 2}.site-footer-contact{grid-column:span 2}.site-footer-bottom{padding:20px 25px;flex-wrap:wrap;gap:14px}.site-footer-bottom p:nth-child(2){order:3;width:100%}}@media(max-width:430px){.site-footer-main{grid-template-columns:1fr}.site-footer-intro,.site-footer-contact{grid-column:auto}}</style>`);

if (document.querySelector('.hero-copy')) {
  set('.hero-copy', '<p class="eyebrow"><span></span> सोच बदलो · गाँव बदलो</p><h1>बदलती <i>सोच</i><br>बदलता <b>गाँव।</b></h1><p class="hero-text">SBGBT ग्रामीण भारत में जनजागरूकता, शिक्षा, महिला सशक्तिकरण और पर्यावरण संरक्षण के माध्यम से विकास की नई राह बना रही है।</p><div class="hero-actions"><a class="button button-primary" href="programs.html">हमारे कार्य देखें <span>↗</span></a><a class="text-link" href="about.html">हमारे बारे में <span>↓</span></a></div>');
  set('.hero-photo figcaption', '<span>SBGBT</span><span>जनभागीदारी से गाँव विकास</span>');
  set('.floating-card', '<span class="pulse"></span><strong>SBGBT</strong><small>ग्रामीण विकास के लिए युवा अभियान</small>');
  set('.impact-strip', '<p>जनजागरूकता से <i>जन विकास।</i></p><span class="impact-star">✳</span><div class="impact-stat"><strong>12</strong><small>प्रमुख कार्यक्षेत्र</small></div><div class="impact-stat"><strong>3</strong><small>उत्थान पहलें</small></div><div class="impact-stat"><strong>1</strong><small>साझा लक्ष्य: गाँव विकास</small></div>');
  set('.about-content h2', 'गाँव की <i>भागीदारी</i> से ही विकास की स्थायी नींव बनती है।');
  set('.about-side', '<p>SBGBT का मानना है कि जागरूक, शिक्षित और संगठित ग्रामीण समुदाय ही समाज को विकास की मुख्यधारा से जोड़ सकता है।</p><a class="text-link dark" href="about.html">और जानें <span>↗</span></a>');
  set('.principle', '<span class="number">हमारी सोच</span><h3>नई रणनीति,<br>नया उत्साह।</h3><p>स्थानीय समस्याओं के स्थानीय समाधान और युवाओं की सकारात्मक ऊर्जा — यही हमारे काम का आधार है।</p>');
  const cards = document.querySelectorAll('.program-card');
  if (cards.length === 3) { cards[0].innerHTML = '<div class="program-index">01</div><div class="program-icon">⌁</div><h3>ग्रामीण शिक्षा<br><i>सबलीकरण।</i></h3><p>आओ पढ़ें-आगे बढ़ें, शिक्षा पाओ-ज्ञान बढ़ाओ प्रतियोगिता, उत्थान पुस्तकालय और कोचिंग के माध्यम से विद्यार्थियों का मार्गदर्शन।</p><a href="programs.html" aria-label="ग्रामीण शिक्षा">↗</a><div class="program-image"><img src="https://www.sbgbteam.com/public/gallery/03-31-2025_0241pm89634.jpg" alt="ग्रामीण शिक्षा"></div>'; cards[1].innerHTML = '<div class="program-index">02</div><div class="program-icon">✿</div><h3>महिला<br><i>सशक्तिकरण।</i></h3><p>बालिका शिक्षा, आत्मविश्वास, स्वावलंबन और ग्रामीण महिलाओं के लिए रोजगार के अवसरों पर केंद्रित प्रयास।</p><a href="programs.html" aria-label="महिला सशक्तिकरण">↗</a><div class="program-image"><img src="https://www.sbgbteam.com/public/gallery/03-31-2025_0245pm26149.jpg" alt="महिला सशक्तिकरण"></div>'; cards[2].innerHTML = '<div class="program-index">03</div><div class="program-icon">◒</div><h3>ग्रीन विलेज<br><i>क्लीन विलेज।</i></h3><p>वृक्षारोपण, जल संरक्षण, स्वच्छता और आधुनिक खेती की जानकारी के साथ पर्यावरण के प्रति जनचेतना।</p><a href="programs.html" aria-label="ग्रीन विलेज">↗</a><div class="program-image"><img src="https://www.sbgbteam.com/public/gallery/01-30-2021_0630pm91593.jpg" alt="वृक्षारोपण"></div>'; }
  set('.quote-copy', '<span class="quote-mark">“</span><blockquote>जनजागरूकता और सक्रिय जनसहभागिता से ही गाँव विकास का लक्ष्य हासिल होता है।</blockquote><p><b>SBGBT</b> · सोच बदलो गाँव बदलो टीम</p>');
  set('.stories h2', 'जमीनी प्रयासों की<br><i>सच्ची कहानियाँ।</i>');
  const stories = document.querySelectorAll('.story');
  if(stories.length === 3){ stories[0].querySelector('h3').textContent='धनौरा से शुरू हुई स्मार्ट विलेज की नई सोच।'; stories[1].querySelector('h3').textContent='उत्थान पुस्तकालय से बच्चों के लिए सीखने का नया संसार।'; stories[2].querySelector('h3').textContent='महिला सशक्तिकरण से आत्मनिर्भरता की ओर बढ़ते कदम।'; }
  set('.cta-content', '<p class="eyebrow centered"><span></span> सकारात्मक बदलाव का हिस्सा बनें <span></span></p><h2>अपने गाँव को<br><i>नई दिशा दें।</i></h2><p>SBGBT के साथ जुड़कर शिक्षा, पर्यावरण और सामाजिक चेतना के लिए अपना योगदान दें।</p><a class="button button-light" href="volunteer.html">SBGBT सदस्य बनें <span>↗</span></a>');
}

if (document.querySelector('.inner-hero')) {
  const page = location.pathname.split('/').pop();
  if (page === 'about.html') { set('.inner-hero', '<p class="eyebrow"><span></span> हमारे बारे में</p><h1>सोच बदलो,<br><i>गाँव बदलो।</i></h1><p>SBGBT जागरूक युवाओं का एक सामाजिक अभियान है, जो ग्रामीण संस्कृति को साथ रखते हुए गाँवों को विकास, आधुनिकता और अवसरों से जोड़ने के लिए काम करता है।</p>'); set('.about-content h2','जागरूक, संगठित और <i>सशक्त गाँव</i> ही समतामूलक समाज की नींव हैं।'); set('.about-side','<p>हमारा विश्वास है कि विकास की शुरुआत जानकारी, संवाद और सक्रिय जनभागीदारी से होती है। जब ग्रामीण समुदाय अपने अधिकारों, कर्तव्यों और उपलब्ध अवसरों को समझता है, तब स्थायी बदलाव संभव होता है।</p><p>SBGBT शिक्षा, स्वास्थ्य, स्वच्छता, पर्यावरण, आधुनिक खेती, रोजगार और सरकारी योजनाओं की जानकारी को लोगों तक पहुँचाने के लिए जमीनी स्तर पर काम करती है।</p>'); set('.principle','<span class="number">हमारी भूमिका</span><h3>समुदाय और<br>प्रशासन के बीच सेतु।</h3><p>हम स्थानीय लोगों, ग्राम पंचायतों, संस्थाओं और प्रशासन के साथ संवाद बनाकर गाँव की समस्याओं के स्थानीय समाधान खोजने में सहयोग करते हैं।</p>'); set('.image-tile.large figcaption','गाँव की भागीदारी, गाँव का विकास।'); set('.values','<div><span>01</span><h3>जन जागरूकता</h3><p>लोगों को उनके अधिकारों, दायित्वों और विकास प्रक्रिया में उनकी भूमिका के प्रति सजग बनाना।</p></div><div><span>02</span><h3>युवा ऊर्जा</h3><p>युवाओं को सकारात्मक, रचनात्मक और राष्ट्र-निर्माण के कार्यों की दिशा देना।</p></div><div><span>03</span><h3>ग्राम सहभागिता</h3><p>ग्राम सभा, विकास समितियों और सामूहिक निर्णयों के माध्यम से स्थानीय समाधान को मजबूत करना।</p></div>'); if(!document.querySelector('.sbgb-objectives')) document.querySelector('.values').insertAdjacentHTML('afterend','<section class="programs section sbgb-objectives"><div class="program-head"><div class="section-label light"><span>02</span><p>हमारे मुख्य उद्देश्य</p></div><h2>बदलाव के लिए<br><i>साझा प्रयास।</i></h2><p>SBGBT अलग-अलग क्षेत्रों में काम करते हुए गाँव के समग्र विकास को आगे बढ़ाती है।</p></div><div class="program-list"><article class="program-card"><div class="program-index">01</div><div class="program-icon">⌁</div><h3>शिक्षा और<br><i>मार्गदर्शन।</i></h3><p>उत्थान पुस्तकालय, कोचिंग, बाल संस्कार केंद्र और प्रतिभा प्रोत्साहन से बच्चों व युवाओं को आगे बढ़ने का अवसर।</p></article><article class="program-card accent"><div class="program-index">02</div><div class="program-icon">✿</div><h3>सशक्त समाज,<br><i>सुरक्षित जीवन।</i></h3><p>महिला सशक्तिकरण, स्वास्थ्य जागरूकता, रक्तदान, सामाजिक कुरीतियों के विरुद्ध संवाद और वैज्ञानिक सोच का प्रसार।</p></article><article class="program-card"><div class="program-index">03</div><div class="program-icon">◒</div><h3>हरित और<br><i>आत्मनिर्भर गाँव।</i></h3><p>जल संरक्षण, स्वच्छता, वृक्षारोपण, आधुनिक खेती, वित्तीय साक्षरता और स्थानीय रोजगार के लिए सामुदायिक प्रयास।</p></article></div></section>'); set('.cta-content','<p class="eyebrow centered"><span></span> आपके साथ, आपके गाँव के लिए <span></span></p><h2>विकास की सोच को<br><i>आंदोलन बनाएं।</i></h2><p>SBGBT के साथ जुड़कर अपने क्षेत्र में शिक्षा, जागरूकता और रचनात्मक बदलाव की पहल करें।</p><a class="button button-light" href="volunteer.html">SBGBT से जुड़ें <span>↗</span></a>'); }
  if (page === 'programs.html') { set('.inner-hero','<p class="eyebrow"><span></span> हमारे कार्य</p><h1>गाँव के साथ,<br><i>गाँव के लिए।</i></h1><p>SBGBT के कार्यक्रम ग्रामीण शिक्षा, महिला सशक्तिकरण, पर्यावरण, स्वास्थ्य और जनभागीदारी को एक साथ आगे बढ़ाते हैं।</p>'); const details=document.querySelectorAll('.program-detail article'); if(details.length===3){details[0].querySelector('.detail-number').textContent='01 / ग्रामीण शिक्षा'; details[0].querySelector('h2').innerHTML='शिक्षा से<br><i>उज्ज्वल भविष्य।</i>'; details[0].querySelector('p').textContent='उत्थान भवन, उत्थान पुस्तकालय, कोचिंग और शिक्षा पाओ-ज्ञान बढ़ाओ प्रतियोगिता ग्रामीण बच्चों को सीखने का बेहतर वातावरण देती है।'; details[1].querySelector('.detail-number').textContent='02 / महिला सशक्तिकरण'; details[1].querySelector('h2').innerHTML='सशक्त नारी,<br><i>समृद्ध गाँव।</i>'; details[1].querySelector('p').textContent='बालिका शिक्षा, आत्मनिर्भरता, स्वास्थ्य-जागरूकता और स्वरोजगार के अवसरों के लिए SBGBT ग्रामीण महिलाओं के साथ काम करती है।'; details[2].querySelector('.detail-number').textContent='03 / ग्रीन विलेज'; details[2].querySelector('h2').innerHTML='स्वच्छ गाँव,<br><i>हरा भविष्य।</i>'; details[2].querySelector('p').textContent='ग्रीन विलेज-क्लीन विलेज अभियान वृक्षारोपण, जल संरक्षण, स्वच्छता और खेती की आधुनिक तकनीकों के प्रति चेतना बढ़ाता है।';} }
  if (page === 'volunteer.html') { set('.inner-hero','<p class="eyebrow"><span></span> SBGBT से जुड़ें</p><h1>अपनी ऊर्जा को<br><i>दिशा दें।</i></h1><p>अपने गाँव और क्षेत्र के विकास में सकारात्मक योगदान देने के लिए SBGBT सदस्य बनें।</p>'); set('.volunteer-copy','<h2>हर युवा के लिए <i>एक भूमिका।</i></h2><p>शिक्षा, पर्यावरण, जागरूकता, रक्तदान, महिला सशक्तिकरण और ग्राम विकास — अपनी रुचि के अनुसार बदलाव का साथी बनें।</p><div class="volunteer-list"><div><b>01</b><span><strong>जुड़ें</strong>अपने क्षेत्र में SBGBT की पहल से जुड़ें।</span></div><div><b>02</b><span><strong>जागरूक करें</strong>सरकारी योजनाओं और सामाजिक विषयों की जानकारी पहुँचाएँ।</span></div><div><b>03</b><span><strong>योगदान दें</strong>शिक्षा, स्वच्छता या पर्यावरण अभियान में सहयोग करें।</span></div></div>'); }
}
if (document.querySelector('.contact-wrap')) { set('.contact-wrap>div','<p class="eyebrow"><span></span> संपर्क</p><h1>बात करें,<br><i>बदलाव बढ़ाएँ।</i></h1><p>SBGBT के कार्य, सदस्यता, CSR साझेदारी या किसी कार्यक्रम की जानकारी के लिए हमसे संपर्क करें।</p><div class="contact-details"><p><b>ईमेल</b><a href="mailto:sbgbteam@gmail.com">sbgbteam@gmail.com</a></p><p><b>फोन</b><a href="tel:+919314408609">+91 9314408609</a></p><p><b>वेबसाइट</b><a href="https://www.sbgbteam.com">www.sbgbteam.com</a></p></div>'); }
if (document.querySelector('.resource-grid')) { const grid=document.querySelector('.resource-grid'); grid.className='program-list'; grid.closest('section').className='programs section'; document.querySelectorAll('.resource-grid article, .program-list article').forEach((card,index)=>{card.classList.add('program-card'); if(index%2)card.classList.add('accent');}); const firstCard=grid.querySelector('article'); if(firstCard){firstCard.querySelector('h2').textContent='उत्थान पत्रिका';firstCard.querySelector('p').textContent='गाँव की कहानियाँ, युवा विचार, उपयोगी जानकारी और SBGBT की जमीनी पहलों का संपादकीय संग्रह।';const link=firstCard.querySelector('a');link.href='uthan-patrika.html';link.removeAttribute('target');link.removeAttribute('rel');link.textContent='पत्रिका पढ़ें ↗';} }

// Final Hindi localisation and page-specific SBGBT details.
document.documentElement.lang = 'hi';
const descriptions = {
  'index.html': 'सोच बदलो गाँव बदलो टीम — जनजागरूकता, ग्रामीण शिक्षा, महिला सशक्तिकरण और समग्र ग्राम विकास के लिए जन अभियान।',
  'about.html': 'SBGBT के उद्देश्य, विचार और गाँव विकास में जनभागीदारी की भूमिका।',
  'programs.html': 'SBGBT के ग्रामीण शिक्षा, महिला सशक्तिकरण, पर्यावरण, स्वास्थ्य और स्मार्ट विलेज कार्यक्रम।',
  'resources.html': 'SBGBT की शिक्षा, पर्यावरण, ग्राम विकास, यात्रा और रक्तदान गतिविधियों की फोटो गैलरी।',
  'uthan-patrika.html': 'उत्थान पत्रिका — ग्रामीण बदलाव की कहानियाँ, उपयोगी जानकारी, युवा विचार और SBGBT की जमीनी पहलें।',
  'volunteer.html': 'SBGBT सदस्य बनें और गाँव विकास की सकारात्मक पहल से जुड़ें।',
  'contact.html': 'SBGBT से संपर्क करें — सदस्यता, CSR साझेदारी और कार्यक्रम संबंधी जानकारी।'
};
let metaDescription = document.querySelector('meta[name="description"]');
if (!metaDescription) { metaDescription = document.createElement('meta'); metaDescription.name = 'description'; document.head.appendChild(metaDescription); }
metaDescription.content = descriptions[currentPage] || descriptions['index.html'];

if (currentPage === 'index.html') {
  document.title = 'SBGBT — सोच बदलो गाँव बदलो टीम';
  set('.section-label p', 'हमारा दृष्टिकोण');
  const programLabels = document.querySelectorAll('.program-head .section-label p');
  programLabels.forEach(el => el.textContent = 'हमारे प्रमुख कार्य');
  const programHead = document.querySelector('.program-head > p');
  if (programHead) programHead.textContent = 'शिक्षा, सशक्तिकरण और पर्यावरण से जुड़े प्रयास आज की जरूरतों के साथ कल का रास्ता बनाते हैं।';
  set('.stories-top .section-label p', 'जमीनी बदलाव');
  document.querySelectorAll('.story-meta').forEach((el, index) => el.textContent = ['स्मार्ट विलेज · धनौरा', 'ग्रामीण शिक्षा · उत्थान', 'महिला सशक्तिकरण · स्वरोजगार'][index]);
  document.querySelectorAll('.story > a').forEach(a => { a.href = 'resources.html'; a.innerHTML = 'और पढ़ें <span>↗</span>'; });
  document.querySelectorAll('.stories-top > a').forEach(a => { a.href='resources.html'; a.innerHTML='सभी गतिविधियाँ <span>↗</span>'; });
  const storyTags = document.querySelectorAll('.story-image > span');
  ['सफलता की कहानी','उत्थान पहल','आत्मनिर्भरता'].forEach((label,i)=>{ if(storyTags[i]) storyTags[i].textContent=label; });
  const scrollCue = document.querySelector('.scroll-cue span'); if(scrollCue) scrollCue.textContent='आगे जानें';
}

if (currentPage === 'programs.html') {
  document.title = 'हमारे कार्य — SBGBT';
  const details = document.querySelectorAll('.program-detail article');
  const data = [
    ['उत्थान भवन, उत्थान पुस्तकालय, उत्थान कोचिंग संस्थान और शिक्षा पाओ–ज्ञान बढ़ाओ प्रतियोगिता विद्यार्थियों को उचित वातावरण, मार्गदर्शन और स्वस्थ प्रतिस्पर्धा देती है।',['उत्थान पुस्तकालय और अध्ययन केंद्र','प्रतिभा प्रोत्साहन एवं मार्गदर्शन','शिक्षा पाओ–ज्ञान बढ़ाओ प्रतियोगिता']],
    ['ग्रामीण बालिकाओं की शिक्षा, आत्मविश्वास और स्वावलंबन के साथ महिलाओं के लिए स्वास्थ्य जागरूकता तथा स्वरोजगार के अवसर विकसित किए जाते हैं।',['बालिका शिक्षा और मार्गदर्शन','स्वास्थ्य एवं स्वच्छता जागरूकता','स्वरोजगार और कौशल विकास']],
    ['ग्रीन विलेज–क्लीन विलेज अभियान के अंतर्गत वृक्षारोपण, जल संरक्षण, स्वच्छता, आधुनिक खेती और पर्यावरण संरक्षण के लिए गाँव-गाँव जनचेतना बनाई जाती है।',['वृक्षारोपण और पर्यावरण संवर्धन','जल संरक्षण एवं स्वच्छता','आधुनिक और टिकाऊ खेती']]
  ];
  details.forEach((article,i)=>{ const p=article.querySelector('p'); if(p)p.textContent=data[i][0]; const ul=article.querySelector('ul'); if(ul)ul.innerHTML=data[i][1].map(x=>`<li>${x}</li>`).join(''); const a=article.querySelector('a'); if(a){a.href='contact.html';a.innerHTML='इस पहल से जुड़ें <span>↗</span>';} });
  document.querySelector('.program-detail')?.insertAdjacentHTML('beforeend','<section class="values program-pillars"><div><span>04</span><h3>स्मार्ट विलेज</h3><p>ग्राम विकास समितियों और स्थानीय समाधान के माध्यम से आदर्श गाँव की संकल्पना।</p></div><div><span>05</span><h3>पंचायती राज</h3><p>ग्राम सभा, सरकारी योजनाओं और विकास कार्यक्रमों के प्रति जागरूकता।</p></div><div><span>06</span><h3>जन स्वास्थ्य</h3><p>स्वास्थ्य शिविर, रक्तदान और स्वस्थ जीवन के लिए सामुदायिक चेतना।</p></div></section>');
}

if (currentPage === 'contact.html') {
  document.title = 'संपर्क — SBGBT';
  set('.contact-form','<p class="eyebrow"><span></span> संदेश भेजें</p><label>आपका नाम<input required name="name" placeholder="पूरा नाम"></label><label>ईमेल पता<input type="email" required name="email" placeholder="name@example.com"></label><label>आपका संदेश<textarea required name="message" placeholder="हम आपकी कैसे सहायता कर सकते हैं?"></textarea></label><button class="button button-primary" type="submit">संदेश भेजें <span>↗</span></button>');
  const form=document.querySelector('.contact-form'); if(form) form.onsubmit=(event)=>{event.preventDefault();form.innerHTML='<h2>धन्यवाद <i>आपका संदेश मिल गया।</i></h2><p>SBGBT टीम शीघ्र आपसे संपर्क करेगी।</p>';};
  set('.impact-strip','<p>संवाद से शुरू होता है <i>बदलाव।</i></p><span class="impact-star">✳</span><div class="impact-stat"><strong>CSR</strong><small>साझेदारी</small></div><div class="impact-stat"><strong>NGO</strong><small>सामाजिक अभियान</small></div>');
}

if (currentPage === 'volunteer.html') {
  document.title = 'SBGBT सदस्य बनें';
  set('.volunteer-form','<p class="eyebrow"><span></span> सदस्यता रुचि फॉर्म</p><label>आपका नाम<input required name="name" placeholder="पूरा नाम"></label><label>ईमेल पता<input type="email" required name="email" placeholder="name@example.com"></label><label>आप किस क्षेत्र में सहयोग करना चाहते हैं?<select name="interest"><option>क्षेत्र चुनें</option><option>ग्रामीण शिक्षा</option><option>पर्यावरण और स्वच्छता</option><option>महिला सशक्तिकरण</option><option>जन जागरूकता</option><option>रक्तदान और स्वास्थ्य</option></select></label><button class="button button-primary" type="submit">रुचि भेजें <span>↗</span></button>');
  const form=document.querySelector('.volunteer-form'); if(form) form.onsubmit=(event)=>{event.preventDefault();form.innerHTML='<h2>धन्यवाद <i>साथ जुड़ने के लिए।</i></h2><p>आपकी जानकारी मिल गई है। SBGBT टीम शीघ्र संपर्क करेगी।</p>';};
}
