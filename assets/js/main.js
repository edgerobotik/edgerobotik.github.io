// EdgE — küçük yardımcı betik: mobil menü, kaydırınca beliren bölümler, iletişim formu
(function () {
  var lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
  var T = {
    tr: { sending: 'Gönderiliyor…', ok: 'Teşekkürler! Mesajınız bize ulaştı, en kısa sürede dönüş yapacağız.', err: 'Mesaj gönderilemedi. Lütfen edgerobotik@gmail.com adresine e-posta gönderin.', consent: 'Lütfen KVKK onay kutusunu işaretleyin.' },
    en: { sending: 'Sending…', ok: 'Thank you! We received your message and will get back to you soon.', err: 'The message could not be sent. Please email edgerobotik@gmail.com.', consent: 'Please tick the privacy consent box.' }
  }[lang];

  // Mobil menü
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Kaydırınca beliren bölümler
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Hareketi azaltma tercihi: videoyu durdur
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach(function (v) { v.removeAttribute('autoplay'); v.pause(); v.setAttribute('controls', ''); });
  }

  // İletişim formu (Formspree)
  var form = document.getElementById('contact-form');
  if (form) {
    var status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.consent.checked) { status.className = 'form-status err'; status.textContent = T.consent; return; }
      if (form._gotcha && form._gotcha.value) { return; } // bot tuzağı
      status.className = 'form-status'; status.textContent = T.sending;
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(function (r) {
          if (r.ok) { form.reset(); status.className = 'form-status ok'; status.textContent = T.ok; }
          else { throw new Error(); }
        })
        .catch(function () { status.className = 'form-status err'; status.textContent = T.err; });
    });
  }
})();
