/* ============================================================
   INSAAF AUTO — MAIN.JS
   ============================================================ */

$(document).ready(function () {

  /* ── Hero Slider ─────────────────────────────────────────── */
  $('.hero-slider').owlCarousel({
    items:              1,
    loop:               true,
    autoplay:           true,
    autoplayTimeout:    5000,
    autoplayHoverPause: true,
    smartSpeed:         700,
    animateOut:         'fadeOut',
    dots:               true,
    nav:                false,
  });

  /* ── Reviews Slider ─────────────────────────────────────── */
  $('.reviews-slider').owlCarousel({
    loop:               true,
    autoplay:           true,
    autoplayTimeout:    4000,
    autoplayHoverPause: true,
    smartSpeed:         500,
    dots:               true,
    nav:                false,
    margin:             0,
    responsive: {
      0:   { items: 1 },
      576: { items: 2 },
      992: { items: 4 },
    }
  });

});
