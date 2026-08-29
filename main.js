// Capelot Plomberie — script principal
document.addEventListener('DOMContentLoaded', function () {

  /* ---- Navigation mobile ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  /* ---- FAQ accordéon ---- */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Galerie / lightbox ---- */
  var galleryItems = document.querySelectorAll('.gallery-item');
  var lightbox = document.getElementById('lightbox');
  if (galleryItems.length && lightbox) {
    var lbImg = document.getElementById('lightbox-img');
    var images = Array.prototype.map.call(galleryItems, function (el) {
      return { src: el.getAttribute('data-full'), alt: el.querySelector('img').alt };
    });
    var current = 0;
    function show(i) {
      current = (i + images.length) % images.length;
      lbImg.src = images[current].src;
      lbImg.alt = images[current].alt;
    }
    galleryItems.forEach(function (el, i) {
      el.addEventListener('click', function () {
        show(i);
        lightbox.classList.add('open');
      });
    });
    var closeBtn = document.getElementById('lightbox-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { lightbox.classList.remove('open'); });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { show(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(current + 1); });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('open');
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ---- Formulaire de devis (Netlify Forms, envoi async) ---- */
  var form = document.getElementById('devis-form');
  if (form) {
    var statusBox = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var submitBtn = form.querySelector('button[type="submit"]');
      var formData = new FormData(form);

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Envoi en cours…'; }
      if (statusBox) { statusBox.className = 'form-status'; statusBox.textContent = ''; }

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      })
        .then(function (response) {
          if (response.ok) {
            form.reset();
            if (statusBox) {
              statusBox.textContent = 'Votre demande a bien été envoyée. Nous vous recontactons rapidement. Pour une urgence, appelez directement le 06 41 91 78 21.';
              statusBox.className = 'form-status ok';
            }
          } else {
            throw new Error('Erreur serveur ' + response.status);
          }
        })
        .catch(function () {
          if (statusBox) {
            statusBox.textContent = "L'envoi a échoué. Merci de nous appeler directement au 06 41 91 78 21 ou d'écrire à csplomberie25@gmail.com.";
            statusBox.className = 'form-status err';
          }
        })
        .finally(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Envoyer ma demande'; }
        });
    });
  }
});
