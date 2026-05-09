/**
 * OVERWORK® Brand Portal
 * Main JavaScript file for interactive functionality
 * Version: 1.0.0
 */

// ═══════════════════════════════
// PAGE NAVIGATION
// ═══════════════════════════════

/**
 * Show specific page and hide others
 * @param {string} pgName - Page ID to show
 * @param {HTMLElement} el - Button element that was clicked
 */
function showPg(pgName, el) {
  // Hide all pages
  const pages = document.querySelectorAll('.pg');
  pages.forEach(p => p.classList.remove('active'));

  // Remove active from all buttons
  const buttons = document.querySelectorAll('.tnb');
  buttons.forEach(b => b.classList.remove('active'));

  // Show selected page
  const targetPage = document.getElementById('pg-' + pgName);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Add active to clicked button
  if (el) {
    el.classList.add('active');
  }
}

// ═══════════════════════════════
// COPY TO CLIPBOARD FUNCTIONS
// ═══════════════════════════════

/**
 * Copy text content to clipboard
 * @param {string} id - Element ID containing text to copy
 */
function copyTxt(id) {
  const el = document.getElementById(id);
  if (!el) return;

  const text = el.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'COPIED!';

    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy text:', err);
  });
}

/**
 * Copy caption template to clipboard
 * @param {number} idx - Index of template in captions array
 */
function copyCaption(idx) {
  const templates = [
    "AWARENESS HOOK\n\nHook: Kalau kamu pernah kerja 10 jam tapi merasa tidak produktif — ini untuk kamu.\n\nBody: Overthinking bukan karakter — ini adalah pola yang bisa diubah. Ribuan pemuda Indonesia terjebak dalam loop yang sama: khawatir → kerja keras tanpa arah → exhausted → khawatir lagi.\n\nAda cara keluarnya. Dan tidak butuh motivasi ekstra.\n\n#Overthinking #GenZIndonesia #KarierMuda #Overwork #ProductivityID",
    "PAIN POINT AGITASI\n\nHook: Kamu sudah scroll 45 menit dan belum mulai kerja. Itu bukan distraksi — itu avoidance.\n\nBody: Avoidance adalah cara otak melindungi diri dari sesuatu yang terasa overwhelming. Bukan tanda kamu lemah. Tanda kamu butuh sistem yang lebih baik — bukan willpower yang lebih keras.\n\nOverwork punya sistemnya. Gratis di link bio.\n\n#ProcrastinationHelp #AnxietyAtWork #GenZ #Overwork #WorkSmarter",
    "SOCIAL PROOF\n\nFormat: Slide per testimonial, nama + kota + profesi.\n\nTemplate: Sebelum Overwork: [kondisi buruk]. Setelah 7 hari: [perubahan konkret spesifik]. Terima kasih sudah hadir untuk pemuda Indonesia.\n\nCatatan: Gunakan nama asli + foto (dengan izin) untuk kredibilitas maksimal.\n\n#Overwork #Testimonial #7DayChallenge #KarierMuda #SuksesBareng",
    "EDUKASI / VALUE\n\nHook: Stanford Research: setelah 55 jam kerja/minggu, produktivitasmu = 0 jam tambahan.\n\nBody: Data ini bukan argumen untuk malas. Ini argumen untuk bekerja dengan lebih sengaja. Jam ke-56, 57, 58 — menghasilkan output yang sama dengan jam 40. Bedanya: kamu lebih exhausted.\n\nKerja cerdas bukan tentang berapa lama — tapi seberapa terarah.\n\n#WorkSmart #Research #Productivity #GenZIndonesia #Overwork #BurnoutPrevention",
    "CTA LANGSUNG\n\nHook: 7 hari. Gratis. Dan bisa mengubah cara kamu bekerja selamanya.\n\nBody: 7-Day Clarity Challenge dari Overwork. Bukan motivational BS. Bukan teori kosong.\n\nFramework yang sama yang digunakan oleh 5,000+ pemuda untuk mulai bergerak ke arah yang benar.\n\nDaftar sekarang — link di bio. Challenge dimulai besok.\n\n#OverworkChallenge #Gratis #GenZ #KarierMuda #7DayChallenge #StartToday",
    "MYTH BUSTING\n\nFormat: Setiap slide — satu mitos vs satu fakta.\n\n❌ Hustle lebih keras = lebih sukses\n✓ Hustle tanpa arah = burnout lebih cepat\n\n❌ Kamu butuh lebih banyak motivasi\n✓ Kamu butuh sistem yang lebih baik\n\n❌ Sukses butuh pengorbanan total\n✓ Sukses butuh prioritas yang tepat\n\n#MythBusting #HustleCulture #WorkSmart #Overwork #GenZIndonesia #CareerTips"
  ];

  if (idx < 0 || idx >= templates.length) {
    console.error('Invalid template index:', idx);
    return;
  }

  navigator.clipboard.writeText(templates[idx]).then(() => {
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'COPIED!';

    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy caption:', err);
  });
}

// ═══════════════════════════════
// INITIALIZATION
// ═══════════════════════════════

/**
 * Initialize the application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
  console.log('OVERWORK® Brand Portal initialized');

  // Set first page as active
  const firstPage = document.querySelector('.pg');
  const firstButton = document.querySelector('.tnb');

  if (firstPage) {
    firstPage.classList.add('active');
  }

  if (firstButton) {
    firstButton.classList.add('active');
  }
});

// ═══════════════════════════════
// UTILITY FUNCTIONS
// ═══════════════════════════════

/**
 * Smooth scroll to element
 * @param {string} elementId - ID of element to scroll to
 */
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

/**
 * Get current page name
 * @returns {string} Name of currently active page
 */
function getCurrentPage() {
  const activePage = document.querySelector('.pg.active');
  return activePage ? activePage.id.replace('pg-', '') : null;
}

/**
 * Log analytics event (for future integration)
 * @param {string} eventName - Name of event
 * @param {object} eventData - Event data object
 */
function logEvent(eventName, eventData = {}) {
  console.log(`Event: ${eventName}`, eventData);
  // Future: Send to analytics service
}
