/* ============================================
   VISION AI — Main JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

  /* ── Scroll reveal ── */
  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
      }
    });
  }, { threshold: 0.07 });

  document.querySelectorAll('.up').forEach(function(el) {
    revealObserver.observe(el);
  });


  /* ── Nav scroll style ── */
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
    } else {
      nav.style.boxShadow = 'none';
    }
  }, { passive: true });


  /* ── Smooth anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = document.querySelector('.nav').offsetHeight;
        const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });


  /* ── Video placeholder click (activates video if added later) ── */
  const vp = document.querySelector('.vp');
  if (vp) {
    vp.addEventListener('click', function() {
      // If you add a real video src, this will try to play it
      const video = document.querySelector('.video-zone video');
      if (video && video.paused) {
        video.play();
        vp.style.display = 'none';
      }
    });
  }

});
