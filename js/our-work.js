/* ============================================================
   Royal Stone Countertop — Our Work
   Plain vanilla JS. No frameworks. Works offline.
   ============================================================ */

/* ---- Photos — edit this list to add or remove photos ---- */
/* Fields: src = grid image, full = full-size image, width/height = grid image
   dimensions (used so the page does not jump), alt = short description. */
const PHOTOS = [
  { src: 'images/our-work/optimized/review-image-original-grid.webp', full: 'images/our-work/optimized/review-image-original-full.webp', width: 800, height: 600, alt: 'Finished kitchen with a white marble island' },
  { src: 'images/our-work/optimized/unnamed-grid.webp', full: 'images/our-work/optimized/unnamed-full.webp', width: 382, height: 510, alt: 'Finished countertop project 2' },
  { src: 'images/our-work/optimized/Screenshot 2026-12-20 173419-grid.webp', full: 'images/our-work/optimized/Screenshot 2026-12-20 173419-full.webp', width: 800, height: 533, alt: 'Finished kitchen with a black countertop' },
  { src: 'images/our-work/optimized/unnamed 1-grid.webp', full: 'images/our-work/optimized/unnamed 1-full.webp', width: 382, height: 510, alt: 'Finished countertop project 4' },
  { src: 'images/our-work/optimized/review-image-original (1)-grid.webp', full: 'images/our-work/optimized/review-image-original (1)-full.webp', width: 800, height: 1421, alt: 'Finished kitchen with a white island, portrait view' },
  { src: 'images/our-work/optimized/unnamed 21321-grid.webp', full: 'images/our-work/optimized/unnamed 21321-full.webp', width: 680, height: 510, alt: 'Finished kitchen island with pendant lights' },
  { src: 'images/our-work/optimized/unnamed 121-grid.webp', full: 'images/our-work/optimized/unnamed 121-full.webp', width: 382, height: 510, alt: 'Finished countertop project 7' },
  { src: 'images/our-work/optimized/unnamed 12321-grid.webp', full: 'images/our-work/optimized/unnamed 12321-full.webp', width: 382, height: 510, alt: 'Finished countertop project 8' },
  { src: 'images/our-work/optimized/unnamed 13-grid.webp', full: 'images/our-work/optimized/unnamed 13-full.webp', width: 382, height: 510, alt: 'Finished countertop project 9' },
  { src: 'images/our-work/optimized/unnamed 787-grid.webp', full: 'images/our-work/optimized/unnamed 787-full.webp', width: 680, height: 510, alt: 'Finished kitchen with a white oven surround' },
  { src: 'images/our-work/optimized/unnamed 1332-grid.webp', full: 'images/our-work/optimized/unnamed 1332-full.webp', width: 382, height: 510, alt: 'Finished countertop project 11' },
  { src: 'images/our-work/optimized/unnamed 232-grid.webp', full: 'images/our-work/optimized/unnamed 232-full.webp', width: 382, height: 510, alt: 'Finished countertop project 12' },
  { src: 'images/our-work/optimized/unnamed 2332-grid.webp', full: 'images/our-work/optimized/unnamed 2332-full.webp', width: 382, height: 510, alt: 'Finished countertop project 13' },
  { src: 'images/our-work/optimized/unnamed 32-grid.webp', full: 'images/our-work/optimized/unnamed 32-full.webp', width: 382, height: 510, alt: 'Finished countertop project 14' },
  { src: 'images/our-work/optimized/unnamed 5334-grid.webp', full: 'images/our-work/optimized/unnamed 5334-full.webp', width: 382, height: 510, alt: 'Finished countertop project 15' },
  { src: 'images/our-work/optimized/unnamed 8231-grid.webp', full: 'images/our-work/optimized/unnamed 8231-full.webp', width: 680, height: 510, alt: 'Finished bathroom vanity with a white top' },
  { src: 'images/our-work/optimized/unnamed 8-grid.webp', full: 'images/our-work/optimized/unnamed 8-full.webp', width: 382, height: 510, alt: 'Finished countertop project 17' },
  { src: 'images/our-work/optimized/unnamed 821-grid.webp', full: 'images/our-work/optimized/unnamed 821-full.webp', width: 382, height: 510, alt: 'Finished countertop project 18' },
  { src: 'images/our-work/optimized/unnamed 821218-grid.webp', full: 'images/our-work/optimized/unnamed 821218-full.webp', width: 382, height: 510, alt: 'Finished countertop project 19' },
  { src: 'images/our-work/optimized/unnamed 887-grid.webp', full: 'images/our-work/optimized/unnamed 887-full.webp', width: 680, height: 510, alt: 'Finished bathroom vanity with a white top' },
  { src: 'images/our-work/optimized/unnamed 889-grid.webp', full: 'images/our-work/optimized/unnamed 889-full.webp', width: 382, height: 510, alt: 'Finished countertop project 21' },
  { src: 'images/our-work/optimized/unnamed 8989-grid.webp', full: 'images/our-work/optimized/unnamed 8989-full.webp', width: 382, height: 510, alt: 'Finished countertop project 22' },
  { src: 'images/our-work/optimized/unnamed 932-grid.webp', full: 'images/our-work/optimized/unnamed 932-full.webp', width: 680, height: 510, alt: 'Finished kitchen with a white island' },
  { src: 'images/our-work/optimized/unnamed 9898-grid.webp', full: 'images/our-work/optimized/unnamed 9898-full.webp', width: 680, height: 510, alt: 'Finished kitchen with a white island and pendants' },
  { src: 'images/our-work/optimized/unnamed 99-grid.webp', full: 'images/our-work/optimized/unnamed 99-full.webp', width: 382, height: 510, alt: 'Finished countertop project 25' },
  { src: 'images/our-work/optimized/unnamed 998-grid.webp', full: 'images/our-work/optimized/unnamed 998-full.webp', width: 680, height: 453, alt: 'Finished kitchen with a grey island' },
  { src: 'images/our-work/optimized/review-image-original (2)-grid.webp', full: 'images/our-work/optimized/review-image-original (2)-full.webp', width: 800, height: 600, alt: 'Finished kitchen with a black island' }
];

/* ---- State ---- */
var currentIndex = 0;
var lightbox = null;
var lightboxImg = null;
var lightboxCounter = null;
var lightboxThumbs = null;

/* ---- Gallery build ---- */
function buildGallery() {
  var gallery = document.getElementById('photo-grid');
  if (!gallery) return;
  gallery.innerHTML = PHOTOS.map(function (p, i) {
    var alt = escapeHtml(p.alt || ('Finished countertop project ' + (i + 1)));
    return '<figure class="photo-item" data-index="' + i + '" tabindex="0" role="button" aria-label="View photo ' + (i + 1) + ': ' + alt + '">' +
      '<div class="photo-frame">' +
        '<img src="' + escapeAttr(p.src) + '" width="' + p.width + '" height="' + p.height + '" alt="' + alt + '" loading="lazy" decoding="async">' +
        '<span class="photo-view-icon" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/></svg>' +
        '</span>' +
      '</div>' +
    '</figure>';
  }).join('');

  // fade-in when each image loads
  gallery.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', function () { img.classList.add('loaded'); });
      img.addEventListener('error', function () { img.classList.add('loaded'); });
    }
  });

  // fade-up as photos scroll into view
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  gallery.querySelectorAll('.photo-item').forEach(function (item) { io.observe(item); });

  // click opens lightbox
  gallery.addEventListener('click', function (e) {
    var item = e.target.closest('.photo-item');
    if (!item) return;
    openLightbox(parseInt(item.getAttribute('data-index'), 10));
  });
  // keyboard: Enter/Space opens lightbox
  gallery.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var item = e.target.closest('.photo-item');
    if (!item) return;
    e.preventDefault();
    openLightbox(parseInt(item.getAttribute('data-index'), 10));
  });
}

/* ---- Lightbox ---- */
function buildLightbox() {
  lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  lightboxImg = document.getElementById('lightbox-img');
  lightboxCounter = document.getElementById('lightbox-counter');
  lightboxThumbs = document.getElementById('lightbox-thumbs');

  // thumbnail strip (desktop only via CSS)
  lightboxThumbs.innerHTML = PHOTOS.map(function (p, i) {
    return '<button class="lb-thumb" type="button" data-index="' + i + '" aria-label="Go to photo ' + (i + 1) + '"><img src="' + escapeAttr(p.src) + '" width="' + p.width + '" height="' + p.height + '" alt="" loading="lazy" decoding="async"></button>';
  }).join('');

  lightboxThumbs.addEventListener('click', function (e) {
    var btn = e.target.closest('.lb-thumb');
    if (!btn) return;
    goTo(parseInt(btn.getAttribute('data-index'), 10));
  });

  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('lightbox-next').addEventListener('click', function () { step(1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // keyboard
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });

  // swipe
  var touchStartX = null;
  lightbox.addEventListener('touchstart', function (e) {
    if (e.changedTouches && e.changedTouches.length) touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    if (touchStartX === null) return;
    if (e.changedTouches && e.changedTouches.length) {
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    }
    touchStartX = null;
  }, { passive: true });
}

function openLightbox(index) {
  currentIndex = index;
  lightbox.classList.add('open');
  document.body.classList.add('lightbox-open');
  document.body.style.overflow = 'hidden';
  showPhoto(currentIndex, true);
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.classList.remove('lightbox-open');
  document.body.style.overflow = '';
}

function showPhoto(index, immediate) {
  var photo = PHOTOS[index];
  if (!photo) return;
  currentIndex = index;

  // fade out, swap, fade in
  var img = lightboxImg;
  img.alt = photo.alt || ('Finished countertop project ' + (index + 1));
  if (immediate) {
    img.src = photo.full;
    img.classList.add('ready');
  } else {
    img.classList.remove('ready');
    var pre = new Image();
    pre.onload = function () {
      img.src = photo.full;
      img.classList.add('ready');
    };
    pre.onerror = function () {
      img.src = photo.full;
      img.classList.add('ready');
    };
    pre.src = photo.full;
  }

  lightboxCounter.textContent = (index + 1) + ' / ' + PHOTOS.length;

  // active thumbnail
  lightboxThumbs.querySelectorAll('.lb-thumb').forEach(function (btn, i) {
    btn.classList.toggle('active', i === index);
  });

  // preload next and previous
  preload((index + 1) % PHOTOS.length);
  preload((index - 1 + PHOTOS.length) % PHOTOS.length);
}

function step(delta) {
  var next = (currentIndex + delta + PHOTOS.length) % PHOTOS.length;
  showPhoto(next, false);
}

function goTo(index) {
  showPhoto(index, false);
}

function preload(index) {
  var photo = PHOTOS[index];
  if (photo) new Image().src = photo.full;
}

/* ---- helpers ---- */
function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function escapeAttr(s) {
  return escapeHtml(s);
}

/* ---- Init ---- */
function init() {
  buildGallery();
  buildLightbox();
  // preload the first full-size photo so the lightbox opens instantly
  preload(0);
  preload(1);
}

document.addEventListener('DOMContentLoaded', init);
