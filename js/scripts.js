/* scripts.js - animations and interactivity */

document.addEventListener('DOMContentLoaded', function(){
  // set current year
  document.querySelectorAll('#year,#year2,#year3,#year4').forEach(el => { if(el) el.textContent = new Date().getFullYear(); });

  // AOS
  if(window.AOS) AOS.init({duration:800, once:true, easing:'ease-in-out'});

  // Swiper
  if(window.Swiper){
    const swiper = new Swiper('.featured-swiper', {
      slidesPerView: 1.05,
      spaceBetween: 18,
      loop: true,
      centeredSlides: true,
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: { 800: { slidesPerView: 2.1 }, 1200: { slidesPerView: 3 } }
    });
  }

  // GSAP hero entrance and scroll-triggered effects
  if(window.gsap){
    gsap.from('.hero-title', {y:40, opacity:0, duration:1, ease:'power3.out'});
    gsap.from('.hero-sub', {y:20, opacity:0, duration:0.9, delay:0.2});
    gsap.from('.hero-media img', {scale:1.08, opacity:0, duration:1.2, delay:0.4, ease:'power3.out'});
    gsap.utils.toArray('.card-animated').forEach((el, i) => {
      gsap.from(el, {y:30, opacity:0, delay:0.2 + i*0.15, duration:0.8, ease:'power3.out'});
    });
    // subtle parallax for background images
    gsap.to('.wave', {y: -30, repeat:-1, yoyo:true, ease:'sine.inOut', duration:6});
  }

  // nav toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if(navToggle && navLinks){
    navToggle.addEventListener('click', ()=> navLinks.classList.toggle('mobile-open'));
  }

  // WhatsApp form
  window.openWhatsAppFromForm = function(){
    const form = document.querySelector('.contact-form');
    if(!form) return;
    const name = form.querySelector('input[type="text"]').value || '';
    const phone = form.querySelector('input[type="tel"]').value || '';
    const msg = form.querySelector('textarea').value || 'I would like to enquire about your gym machines.';
    const text = encodeURIComponent('Name: ' + name + '\\nPhone: ' + phone + '\\nMessage: ' + msg);
    const url = 'https://wa.me/+919319967621?text=' + text;
    window.open(url,'_blank');
  }

  // reveal fade-up on scroll (fallback if AOS not loaded)
  const fadeEls = document.querySelectorAll('.fade-up');
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('show');
    });
  }, {threshold:0.15});
  fadeEls.forEach(el => io.observe(el));
});
