// Simple savings & compound interest calculator
// Calculates future value with monthly contributions using monthly compounding

function formatCurrency(num){
  return '₹' + Number(num).toLocaleString('en-IN', {maximumFractionDigits:2});
}

function calculate(){
  const P = parseFloat(document.getElementById('initial').value) || 0;
  const PMT = parseFloat(document.getElementById('monthly').value) || 0;
  const annual = parseFloat(document.getElementById('rate').value) || 0;
  const years = parseFloat(document.getElementById('years').value) || 0;

  const r = annual/100; // annual rate
  const n = 12; // monthly compounding
  const periods = years * n;
  const monthlyRate = r / n;

  // Future value of principal
  const fvP = P * Math.pow(1 + monthlyRate, periods);

  // Future value of monthly contributions (ordinary annuity)
  let fvPMT = 0;
  if(monthlyRate === 0){
    fvPMT = PMT * periods;
  } else {
    fvPMT = PMT * ( (Math.pow(1 + monthlyRate, periods) - 1) / monthlyRate );
  }

  const fv = fvP + fvPMT;

  document.getElementById('fv').textContent = formatCurrency(fv);
  document.getElementById('summary').textContent = `After ${years} year(s) at ${annual}% pa, with ₹${PMT}/month contributions.`;
  document.getElementById('calcResult').classList.remove('hidden');
}

function resetCalc(){
  document.getElementById('initial').value = 10000;
  document.getElementById('monthly').value = 2000;
  document.getElementById('rate').value = 7;
  document.getElementById('years').value = 10;
  document.getElementById('calcResult').classList.add('hidden');
}

window.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.getElementById('calcBtn');
  const reset = document.getElementById('resetBtn');
  btn.addEventListener('click', calculate);
  reset.addEventListener('click', resetCalc);
});

// FAQ accordion behaviour
function initFAQ(){
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item=>{
    const btn = item.querySelector('.faq-btn');
    const panel = item.querySelector('.faq-panel');
    btn.addEventListener('click', ()=>{
      const isOpen = item.classList.toggle('faq-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      // close other items (optional: keep multiple open if you prefer)
      items.forEach(other=>{
        if(other !== item){
          other.classList.remove('faq-open');
          const otherBtn = other.querySelector('.faq-btn');
          if(otherBtn) otherBtn.setAttribute('aria-expanded','false');
        }
      });
    });
    // keyboard: Enter/Space should toggle
    btn.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        btn.click();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initFAQ);

// Contact form handling: client-side validation and localStorage persistence
function showContactAlert(message, type='success'){
  const el = document.getElementById('contactAlert');
  if(!el) return;
  el.textContent = message;
  el.classList.remove('hidden','contact-success','contact-error');
  el.classList.add(type === 'success' ? 'contact-success' : 'contact-error');
}

function clearContactAlert(){
  const el = document.getElementById('contactAlert');
  if(!el) return;
  el.textContent = '';
  el.classList.add('hidden');
  el.classList.remove('contact-success','contact-error');
}

function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    clearContactAlert();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const pref = document.getElementById('pref').value;
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const consent = document.getElementById('consent').checked;

    // basic validation
    if(!name || !email || !subject || !message){
      showContactAlert('Please fill all required fields.', 'error');
      return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRe.test(email)){
      showContactAlert('Please enter a valid email address.', 'error');
      return;
    }
    if(!consent){
      showContactAlert('Please consent to follow-up communications.', 'error');
      return;
    }

    // prepare submission object
    const submission = {
      id: Date.now(),
      name, email, phone, pref, subject, message,
      createdAt: new Date().toISOString()
    };

    // save to localStorage (simple queue)
    try{
      const key = 'contactSubmissions';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push(submission);
      localStorage.setItem(key, JSON.stringify(existing));
      showContactAlert('Thanks — your message was saved locally. We will contact you soon.','success');
      form.reset();
    }catch(err){
      console.error('Could not save submission', err);
      showContactAlert('Unable to save your message locally. Please try again.','error');
    }
  });

  const clearBtn = document.getElementById('clearBtn');
  if(clearBtn){
    clearBtn.addEventListener('click', ()=>{
      form.reset();
      clearContactAlert();
    });
  }
}

document.addEventListener('DOMContentLoaded', initContactForm);

// Navigation toggle for small screens
function initNav(){
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if(!toggle || !menu) return;
  toggle.addEventListener('click', ()=>{
    menu.classList.toggle('open');
    const expanded = menu.classList.contains('open');
    toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  });
}

document.addEventListener('DOMContentLoaded', initNav);

// Help / Chat interactions
function initHelp(){
  const openBtn = document.getElementById('openChat');
  const closeBtn = document.getElementById('closeChat');
  const chat = document.getElementById('helpChat');
  const sendBtn = document.getElementById('sendChat');
  const input = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  if(!chat) return;

  function showChat(){
    chat.style.display = 'block';
    chat.setAttribute('aria-hidden','false');
    input && input.focus();
  }
  function hideChat(){
    chat.style.display = 'none';
    chat.setAttribute('aria-hidden','true');
  }

  if(openBtn) openBtn.addEventListener('click', showChat);
  if(closeBtn) closeBtn.addEventListener('click', hideChat);

  if(sendBtn && input){
    sendBtn.addEventListener('click', ()=>{
      const text = input.value && input.value.trim();
      if(!text) return;
      const el = document.createElement('div');
      el.className = 'text-sm';
      el.textContent = 'You: ' + text;
      messages.appendChild(el);
      messages.scrollTop = messages.scrollHeight;
      input.value = '';

      // demo automated reply
      setTimeout(()=>{
        const reply = document.createElement('div');
        reply.className = 'text-sm text-gray-600 mt-2';
        reply.textContent = 'Support: Thanks for your message — our team will follow up via email.';
        messages.appendChild(reply);
        messages.scrollTop = messages.scrollHeight;
      }, 700);
    });
  }
}

document.addEventListener('DOMContentLoaded', initHelp);

// Favorites: heart and star toggles persisted in localStorage
function getFavorites(){
  try{ return JSON.parse(localStorage.getItem('favorites')||'{}'); }catch(e){ return {}; }
}
function saveFavorites(obj){ try{ localStorage.setItem('favorites', JSON.stringify(obj)); }catch(e){ console.warn('Could not save favorites', e); } }

function showFavToast(msg){
  let t = document.getElementById('favToast');
  if(!t){ t = document.createElement('div'); t.id = 'favToast'; t.className = 'toast-fav'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  setTimeout(()=> t.classList.remove('show'), 1600);
}

function initFavorites(){
  const favBtns = Array.from(document.querySelectorAll('.fav-btn'));
  if(!favBtns.length) return;
  const favs = getFavorites();
  // initialize state
  favBtns.forEach(btn=>{
    const id = btn.dataset.id;
    const type = btn.classList.contains('heart') ? 'heart' : 'star';
    const state = favs[id] && favs[id][type];
    btn.setAttribute('aria-pressed', state ? 'true' : 'false');
  });

  // click handlers
  favBtns.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.dataset.id;
      const type = btn.classList.contains('heart') ? 'heart' : 'star';
      const favs = getFavorites();
      if(!favs[id]) favs[id] = { heart:false, star:false };
      favs[id][type] = !favs[id][type];
      saveFavorites(favs);
      btn.setAttribute('aria-pressed', favs[id][type] ? 'true' : 'false');
      showFavToast(favs[id][type] ? (type === 'heart' ? 'Added to favorites' : 'Starred') : (type === 'heart' ? 'Removed from favorites' : 'Unstarred'));
    });
  });
}

document.addEventListener('DOMContentLoaded', initFavorites);

// Slideshow / Carousel implementation
function initSlideshow(){
  const root = document.getElementById('mainSlideshow');
  if(!root) return;
  const slidesWrap = root.querySelector('.slides');
  const slides = Array.from(root.querySelectorAll('.slide'));
  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');
  const indicatorsWrap = document.getElementById('slideshowIndicators');
  let index = 0;
  let timer = null;
  const interval = 4500;

  // create indicators
  slides.forEach((s,i)=>{
    const btn = document.createElement('button');
    btn.setAttribute('aria-label','Go to slide ' + (i+1));
    if(i===0) btn.classList.add('active');
    btn.addEventListener('click', ()=>{ goTo(i); restart(); });
    indicatorsWrap.appendChild(btn);
  });

  function update(){
    slidesWrap.style.transform = `translateX(-${index*100}%)`;
    const dots = Array.from(indicatorsWrap.children);
    dots.forEach((d,i)=> d.classList.toggle('active', i===index));
  }

  function nextSlide(){ index = (index+1) % slides.length; update(); }
  function prevSlide(){ index = (index-1 + slides.length) % slides.length; update(); }
  function goTo(i){ index = Math.max(0, Math.min(i, slides.length-1)); update(); }

  function start(){ timer = setInterval(nextSlide, interval); }
  function stop(){ if(timer) { clearInterval(timer); timer = null; } }
  function restart(){ stop(); start(); }

  // mouse / touch pause
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);

  // optional touch support: swipe
  let startX = 0;
  root.addEventListener('touchstart', (e)=> startX = e.touches[0].clientX );
  root.addEventListener('touchend', (e)=>{
    const endX = e.changedTouches[0].clientX;
    const dx = endX - startX;
    if(Math.abs(dx) > 40){ if(dx < 0) nextSlide(); else prevSlide(); restart(); }
  });

  if(next) next.addEventListener('click', ()=>{ nextSlide(); restart(); });
  if(prev) prev.addEventListener('click', ()=>{ prevSlide(); restart(); });

    // keyboard navigation: left / right arrows
    document.addEventListener('keydown', (e) => {
      if (!document.querySelector('.slideshow')) return;
      if (e.key === 'ArrowLeft') {
        prevSlide();
        restart();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
        restart();
      }
    });

  // start autoplay
  start();
}

document.addEventListener('DOMContentLoaded', initSlideshow);

// set copyright year in footers
document.addEventListener('DOMContentLoaded', ()=>{
  try{
    const yEl = document.getElementById('year');
    if(yEl) yEl.textContent = new Date().getFullYear();
  }catch(e){ console.warn('Could not set year', e); }
});

// Newsletter subscribe modal behavior
function initSubscribe(){
  const open = document.getElementById('openSubscribe');
  const modalWrap = document.getElementById('subscribeModal');
  const close = document.getElementById('closeSubscribe');
  const subscribeBtn = document.getElementById('subscribeBtn');
  const emailInput = document.getElementById('subscribeEmail');
  if(!open || !modalWrap || !close || !subscribeBtn || !emailInput) return;

  function showModal(){ modalWrap.style.display = 'flex'; modalWrap.setAttribute('aria-hidden','false'); emailInput.focus(); }
  function hideModal(){ modalWrap.style.display = 'none'; modalWrap.setAttribute('aria-hidden','true'); }

  open.addEventListener('click', (e)=>{ e.preventDefault(); showModal(); });
  close.addEventListener('click', (e)=>{ e.preventDefault(); hideModal(); });

  modalWrap.addEventListener('click', (e)=>{ if(e.target === modalWrap) hideModal(); });

  subscribeBtn.addEventListener('click', ()=>{
    const email = (emailInput.value || '').trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email)){
      showFavToast('Please enter a valid email address');
      return;
    }
    try{
      const key = 'newsletter';
      const payload = { email, subscribedAt: new Date().toISOString() };
      localStorage.setItem(key, JSON.stringify(payload));
      showFavToast('Thanks — you are subscribed');
      hideModal();
      emailInput.value = '';
    }catch(err){
      console.warn('Subscribe failed', err);
      showFavToast('Unable to save subscription');
    }
  });
}

document.addEventListener('DOMContentLoaded', initSubscribe);
