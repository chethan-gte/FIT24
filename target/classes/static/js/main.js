/**
 * FIT24 - Custom JavaScript
 * Modals, chat, gallery, navbar, reveal animations
 */
(function () {
  'use strict';

  function closeModals() {
    document.querySelectorAll('.modal-overlay').forEach(function (el) {
      el.classList.remove('active');
    });
  }

  function switchModal(modalId) {
    closeModals();
    var el = document.getElementById(modalId);
    if (el) el.classList.add('active');
  }

  function toggleChat() {
    var chatWindow = document.getElementById('chatWindow');
    var chatIcon = document.getElementById('chatIcon');
    var isOpen = chatWindow && chatWindow.style.opacity === '1';

    if (!chatWindow || !chatIcon) return;
    if (!isOpen) {
      chatWindow.style.opacity = '1';
      chatWindow.style.pointerEvents = 'auto';
      chatWindow.style.transform = 'translateY(0)';
      chatIcon.className = 'fa-solid fa-xmark';
      chatIcon.style.fontSize = '24px';
    } else {
      chatWindow.style.opacity = '0';
      chatWindow.style.pointerEvents = 'none';
      chatWindow.style.transform = 'translateY(20px)';
      chatIcon.className = 'fa-brands fa-whatsapp';
      chatIcon.style.fontSize = '32px';
    }
  }

  window.closeModals = closeModals;
  window.switchModal = switchModal;
  window.toggleChat = toggleChat;

  var selectedPlan = '';
  function openChatWithPlan(plan) {
    selectedPlan = plan;
    var chatWindow = document.getElementById('chatWindow');
    if (chatWindow && chatWindow.style.opacity !== '1') toggleChat();
    if (chatWindow) chatWindow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  window.openChatWithPlan = openChatWithPlan;

  var whatsappForm = document.getElementById('whatsappForm');
  var enquirySuccess = document.getElementById('enquirySuccess');
  if (whatsappForm && enquirySuccess) {
    whatsappForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      var name = document.getElementById('waName').value.trim();
      var email = document.getElementById('waEmail').value.trim();
      var phone = document.getElementById('waPhone').value.trim();
      var cleanPhone = phone.replace(/[\s\-+]/g, '');
      var phoneWithCode = (cleanPhone.indexOf('91') === 0 && cleanPhone.length === 12)
        ? cleanPhone
        : '91' + cleanPhone.slice(-10);
      var msgText = selectedPlan
        ? 'Hello, my name is ' + name + '. I hope you are doing well. I would like to kindly enquire about the *' + selectedPlan + '* plan available at FIT24.\n\nCould you please share more details regarding the program, membership options, and any other relevant information?\n\nThank you, and I look forward to your response.'
        : 'Hello, my name is ' + name + '. I hope you are doing well. I would like to kindly enquire about the fitness programs available at FIT24.\n\nCould you please share more details regarding the available programs, membership options, and any other relevant information?\n\nThank you, and I look forward to your response.';
      var leadData = { name: name, email: email, phone: phoneWithCode };
      try {
        await fetch('http://localhost:5000/api/chatbot-lead', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadData)
        });
      } catch (err) {
        console.error('Failed to save lead:', err);
      }
      whatsappForm.style.display = 'none';
      enquirySuccess.style.display = 'flex';
      enquirySuccess.style.flexDirection = 'column';
      var whatsappMsg = encodeURIComponent(msgText);
      var whatsappUrl = 'https://wa.me/919164239420?text=' + whatsappMsg;
      setTimeout(function () {
        window.open(whatsappUrl, '_blank');
        var chatWindow = document.getElementById('chatWindow');
        var chatIcon = document.getElementById('chatIcon');
        if (chatWindow && chatIcon) {
          chatWindow.style.opacity = '0';
          chatWindow.style.pointerEvents = 'none';
          chatWindow.style.transform = 'translateY(20px)';
          chatIcon.className = 'fa-brands fa-whatsapp';
          chatIcon.style.fontSize = '32px';
        }
        setTimeout(function () {
          whatsappForm.reset();
          whatsappForm.style.display = 'flex';
          enquirySuccess.style.display = 'none';
          selectedPlan = '';
        }, 400);
      }, 1500);
    });
  }

  var reveals = document.querySelectorAll('.reveal');
  function reveal() {
    var windowHeight = window.innerHeight;
    for (var i = 0; i < reveals.length; i++) {
      var elementTop = reveals[i].getBoundingClientRect().top;
      if (elementTop < windowHeight - 100) reveals[i].classList.add('visible');
    }
  }
  window.addEventListener('scroll', reveal);
  reveal();

  var galleryImages = [];
  var galleryAutoTimer = null;
  var galleryPaused = false;
  var GALLERY_AUTO_INTERVAL = 5000;

  function getGallerySlideWidth() {
    var carousel = document.getElementById('galleryGrid');
    if (!carousel) return 300;
    var first = carousel.querySelector('.arena-item');
    if (first) return first.offsetWidth + 20;
    return 300;
  }

  var lastArenaScroll = 0;
  function scrollArena(dir) {
    var now = Date.now();
    if (now - lastArenaScroll < 350) return;
    lastArenaScroll = now;
    var carousel = document.getElementById('galleryGrid');
    if (carousel) {
      var step = getGallerySlideWidth();
      carousel.scrollBy({ left: dir * step, behavior: 'smooth' });
    }
  }

  function startGalleryAutoScroll() {
    stopGalleryAutoScroll();
    if (galleryPaused) return;
    galleryAutoTimer = setInterval(function () {
      if (galleryPaused) return;
      var carousel = document.getElementById('galleryGrid');
      if (!carousel) return;
      var maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (maxScroll <= 0) return;
      var step = getGallerySlideWidth();
      var next = carousel.scrollLeft + step;
      if (next >= maxScroll) carousel.scrollTo({ left: 0, behavior: 'smooth' });
      else carousel.scrollBy({ left: step, behavior: 'smooth' });
    }, GALLERY_AUTO_INTERVAL);
  }

  function stopGalleryAutoScroll() {
    if (galleryAutoTimer) {
      clearInterval(galleryAutoTimer);
      galleryAutoTimer = null;
    }
  }

  function setGalleryPaused(paused) {
    galleryPaused = paused;
    if (galleryPaused) stopGalleryAutoScroll();
    else startGalleryAutoScroll();
  }

  /* Lightbox */
  var lightboxIndex = 0;
  var lightboxEl = null;
  var lightboxImg = null;

  function openLightbox(index) {
    if (!galleryImages.length) return;
    lightboxIndex = (index + galleryImages.length) % galleryImages.length;
    if (!lightboxEl) lightboxEl = document.getElementById('galleryLightbox');
    if (!lightboxImg) lightboxImg = document.getElementById('lightboxImg');
    if (!lightboxEl || !lightboxImg) return;
    setGalleryPaused(true);
    lightboxImg.src = '/img/' + galleryImages[lightboxIndex];
    lightboxEl.removeAttribute('hidden');
    lightboxEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) lightboxEl = document.getElementById('galleryLightbox');
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('hidden', '');
    document.body.style.overflow = '';
    setGalleryPaused(false);
  }

  function lightboxPrev() {
    lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = '/img/' + galleryImages[lightboxIndex];
  }

  function lightboxNext() {
    lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
    if (lightboxImg) lightboxImg.src = '/img/' + galleryImages[lightboxIndex];
  }

  function initGalleryLightbox() {
    lightboxEl = document.getElementById('galleryLightbox');
    lightboxImg = document.getElementById('lightboxImg');
    if (!lightboxEl) return;
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', lightboxPrev);
    document.getElementById('lightboxNext').addEventListener('click', lightboxNext);
    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightboxEl || !lightboxEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev();
      if (e.key === 'ArrowRight') lightboxNext();
    });
  }

  async function loadGallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;
    try {
      var response = await fetch('/api/gallery-images');
      var images = await response.json();
      galleryImages = images.slice();
      grid.innerHTML = images.map(function (img, i) {
        return '<div class="arena-item" data-index="' + i + '"><div class="facility-card"><div class="facility-img-wrapper">' +
          '<img src="/img/' + img + '" alt="Gym facility" class="facility-img"></div></div></div>';
      }).join('');
      grid.addEventListener('click', function (e) {
        var card = e.target.closest('.arena-item');
        if (!card) return;
        var idx = parseInt(card.getAttribute('data-index'), 10);
        if (!isNaN(idx)) openLightbox(idx);
      });
      var wrapper = grid.closest('.arena-carousel-wrapper');
      if (wrapper) {
        wrapper.addEventListener('mouseenter', function () { setGalleryPaused(true); });
        wrapper.addEventListener('mouseleave', function () { setGalleryPaused(false); });
      }
      initGalleryLightbox();
      startGalleryAutoScroll();
      reveal();
    } catch (err) {
      console.error('Failed to load gallery:', err);
    }
  }

  window.scrollArena = scrollArena;

  function bindGalleryNavButtons() {
    function goPrev() { scrollArena(-1); }
    function goNext() { scrollArena(1); }
    ['galleryPrev', 'galleryNext', 'galleryPrevBottom', 'galleryNextBottom'].forEach(function (id) {
      var btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', function (e) { e.preventDefault(); (id.indexOf('Prev') >= 0 ? goPrev : goNext)(); });
      }
    });
  }

  function initTestimonialCarousel() {
    var track = document.getElementById('testiCarousel');
    var prevBtn = document.getElementById('testiPrev');
    var nextBtn = document.getElementById('testiNext');
    if (!track || !prevBtn || !nextBtn) return;
    var cards = track.querySelectorAll('.testi-card');
    var gap = 24;
    var autoTimer = null;
    var paused = false;
    var AUTO_INTERVAL = 6500;

    function getScrollAmount() {
      var first = cards[0];
      return first ? first.offsetWidth + gap : 320;
    }

    function scrollBy(dir) {
      var amount = getScrollAmount() * dir;
      track.scrollBy({ left: amount, behavior: 'smooth' });
    }

    function autoAdvance() {
      if (paused) return;
      var max = track.scrollWidth - track.clientWidth;
      if (max <= 0) return;
      var next = track.scrollLeft + getScrollAmount();
      if (next >= max) track.scrollTo({ left: 0, behavior: 'smooth' });
      else scrollBy(1);
    }

    function startAuto() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(autoAdvance, AUTO_INTERVAL);
    }

    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    track.closest('.testi-carousel-wrapper').addEventListener('mouseenter', function () { paused = true; stopAuto(); });
    track.closest('.testi-carousel-wrapper').addEventListener('mouseleave', function () { paused = false; startAuto(); });

    prevBtn.addEventListener('click', function () { scrollBy(-1); startAuto(); });
    nextBtn.addEventListener('click', function () { scrollBy(1); startAuto(); });

    startAuto();
  }

  function initTrainersCarousel() {
    var track = document.getElementById('trainersCarousel');
    var prevBtn = document.getElementById('trainersPrev');
    var nextBtn = document.getElementById('trainersNext');
    if (!track || !prevBtn || !nextBtn) return;

    var cards = track.querySelectorAll('.trainer-card');
    var gap = 30;
    var autoTimer = null;
    var paused = false;
    var AUTO_INTERVAL = 6000;

    function getScrollAmount() {
      var first = cards[0];
      return first ? first.offsetWidth + gap : 350;
    }

    function scrollBy(dir) {
      var amount = getScrollAmount() * dir;
      track.scrollBy({ left: amount, behavior: 'smooth' });
    }

    function autoAdvance() {
      if (paused) return;
      var max = track.scrollWidth - track.clientWidth;
      if (max <= 0) return;
      var next = track.scrollLeft + getScrollAmount();
      if (next >= max - 10) track.scrollTo({ left: 0, behavior: 'smooth' });
      else scrollBy(1);
    }

    function startAuto() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(autoAdvance, AUTO_INTERVAL);
    }

    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    var wrapper = track.closest('.trainers-carousel-wrapper');
    if (wrapper) {
      wrapper.addEventListener('mouseenter', function () { paused = true; stopAuto(); });
      wrapper.addEventListener('mouseleave', function () { paused = false; startAuto(); });
    }

    prevBtn.addEventListener('click', function () { scrollBy(-1); startAuto(); });
    nextBtn.addEventListener('click', function () { scrollBy(1); startAuto(); });

    startAuto();
  }

  document.addEventListener('DOMContentLoaded', function () {
    closeModals(); // Ensure no modal is shown on home page load
    bindGalleryNavButtons();
    loadGallery();
    initTestimonialCarousel();
    initTrainersCarousel();
  });

  var navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    });
  }

  document.querySelectorAll('a[href="#gallery"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var gallery = document.getElementById('gallery');
      if (gallery) {
        e.preventDefault();
        gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', '#gallery');
      }
    });
  });

  /* Footer nav: same smooth scroll and stop as top nav */
  var footer = document.getElementById('footer');
  if (footer) {
    footer.querySelectorAll('a[href^="#"]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === '#') return;
      var id = href.slice(1);
      var target = document.getElementById(id);
      if (target) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.pushState(null, '', href);
        });
      }
    });
  }
})();
