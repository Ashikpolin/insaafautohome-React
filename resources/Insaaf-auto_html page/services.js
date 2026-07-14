/* ============================================================
   INSAAF AUTO — SERVICES.JS
   Category filter + live search
   ============================================================ */

$(document).ready(function () {

  /* ── Category filter tabs ─────────────────────────────────── */
  $('.svc-cat__tab').on('click', function () {
    const filter = $(this).data('filter');

    // Update active tab
    $('.svc-cat__tab').removeClass('active');
    $(this).addClass('active');

    // Show/hide rows
    $('.svc-row').each(function () {
      const cat = $(this).data('category');
      if (filter === 'all' || cat === filter) {
        $(this).removeClass('hidden');
      } else {
        $(this).addClass('hidden');
      }
    });
  });

  /* ── Live search ─────────────────────────────────────────── */
  $('#svcSearch').on('input', function () {
    const query = $(this).val().toLowerCase().trim();

    $('.svc-row').each(function () {
      const name = $(this).find('.svc-row__name').text().toLowerCase();
      const desc = $(this).find('.svc-row__desc').text().toLowerCase();
      if (name.includes(query) || desc.includes(query)) {
        $(this).removeClass('hidden');
      } else {
        $(this).addClass('hidden');
      }
    });
  });

});
