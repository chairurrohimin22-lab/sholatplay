/* =====================================================================
   VISUALS.JS — AVATAR KUSTOM SVG, 11 GERAKAN SHOLAT SVG, & CONFETTI
   ===================================================================== */

/**
 * Menghasilkan SVG Avatar karakter santri yang ceria & bisa dikustomisasi.
 * @param {string} colorHex - Kode warna utama karakter
 * @param {string} accessory - 'peci' | 'kopiah' | 'hijab' | 'cap' | 'glasses' | 'none'
 * @returns {string} Markup SVG siap tempel
 */
function renderAvatarSVG(colorHex = "#10b981", accessory = "peci") {
  const colorObj = (typeof AVATAR_COLORS !== "undefined"
    ? AVATAR_COLORS.find(c => c.hex === colorHex)
    : null) || { hex: colorHex, dark: "#047857" };

  const bodyFill = colorObj.hex;
  const bodyDark = colorObj.dark;

  // Lapisan belakang khusus hijab (kerudung membingkai wajah & bahu)
  const hijabBack = accessory === "hijab"
    ? `<path d="M18 52 C18 22, 82 22, 82 52 L85 88 C70 94, 30 94, 15 88 Z" fill="${bodyDark}" />
       <path d="M22 50 C22 25, 78 25, 78 50 L80 84 C66 89, 34 89, 20 84 Z" fill="${bodyFill}" />`
    : "";

  // Lapisan atas aksesori
  let topAccessory = "";
  if (accessory === "peci") {
    topAccessory = `
      <path d="M27 33 C27 17, 73 17, 73 33 L75 39 C60 42, 40 42, 25 39 Z" fill="#1e293b" />
      <path d="M26 36 C42 39, 58 39, 74 36" stroke="#f59e0b" stroke-width="2.2" fill="none" stroke-linecap="round" />
    `;
  } else if (accessory === "kopiah") {
    topAccessory = `
      <path d="M27 34 C27 17, 73 17, 73 34 L74 39 C58 41, 42 41, 26 39 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      <path d="M32 29 H68 M30 34 H70" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3" stroke-linecap="round" />
    `;
  } else if (accessory === "hijab") {
    topAccessory = `
      <path d="M23 47 C24 27, 76 27, 77 47 C71 36, 29 36, 23 47 Z" fill="${bodyDark}" opacity="0.55" />
      <path d="M24 58 C34 70, 66 70, 76 58 L78 82 C62 88, 38 88, 22 82 Z" fill="${bodyFill}" opacity="0.92" />
      <circle cx="50" cy="70" r="2.6" fill="#fef3c7" />
    `;
  } else if (accessory === "cap") {
    topAccessory = `
      <path d="M26 36 C26 16, 74 16, 74 36 Z" fill="#f59e0b" />
      <path d="M24 35 C42 32, 66 32, 86 38 C87 40, 84 42, 74 41 C56 39, 38 39, 24 37 Z" fill="#d97706" />
      <circle cx="50" cy="21" r="2.5" fill="#fef3c7" />
    `;
  } else if (accessory === "glasses") {
    topAccessory = `
      <g stroke="#1e293b" stroke-width="2.5" fill="rgba(255,255,255,0.28)">
        <rect x="30" y="42" width="16" height="12" rx="4" />
        <rect x="54" y="42" width="16" height="12" rx="4" />
        <line x1="46" y1="47" x2="54" y2="47" />
        <line x1="25" y1="46" x2="30" y2="47" />
        <line x1="70" y1="47" x2="75" y2="46" />
      </g>
    `;
  }

  return `
    <svg viewBox="0 0 100 100" class="w-full h-full drop-shadow-sm" aria-hidden="true">
      <!-- Lingkaran latar lembut -->
      <circle cx="50" cy="50" r="46" fill="#ffffff" opacity="0.65" />
      ${hijabBack}

      <!-- Badan / Bahu (Baju Koko / Gamis) -->
      <path d="M22 92 C24 72, 76 72, 78 92 Z" fill="${bodyFill}" />
      <path d="M44 74 L50 85 L56 74" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.85" />

      <!-- Wajah -->
      <rect x="26" y="28" width="48" height="44" rx="22" fill="#fde6c4" stroke="#f3cfa0" stroke-width="1.5" />

      <!-- Pipi merona -->
      <ellipse cx="35" cy="56" rx="4.2" ry="2.4" fill="#fda4af" opacity="0.6" />
      <ellipse cx="65" cy="56" rx="4.2" ry="2.4" fill="#fda4af" opacity="0.6" />

      <!-- Mata ceria -->
      <circle cx="39" cy="48" r="3.6" fill="#1e293b" />
      <circle cx="61" cy="48" r="3.6" fill="#1e293b" />
      <circle cx="40.2" cy="46.8" r="1.2" fill="#ffffff" />
      <circle cx="62.2" cy="46.8" r="1.2" fill="#ffffff" />

      <!-- Senyum hangat -->
      <path d="M43 58 Q50 64 57 58" fill="none" stroke="#92400e" stroke-width="2.5" stroke-linecap="round" />

      ${topAccessory}
    </svg>
  `;
}

/* =====================================================================
   11 ILUSTRASI SILUET SVG GERAKAN SHOLAT (OTOMATIS MENGIKUTI BARIS AKTIF)
   ===================================================================== */
const POSE_META = {
  niat: {
    title: "Berdiri Tegak & Niat",
    hint: "Menghadap kiblat dengan tenang sebelum Takbiratul Ihram",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="10" y1="56" x2="54" y2="56" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="32" cy="14" r="6" fill="#059669" />
        <path d="M27 23 C27 21, 37 21, 37 23 L38 40 L26 40 Z" fill="#10b981" />
        <path d="M28 40 L27 54 M36 40 L37 54" stroke="#047857" stroke-width="4" stroke-linecap="round" />
        <path d="M26 25 L22 37 M38 25 L42 37" stroke="#059669" stroke-width="3.2" stroke-linecap="round" />
        <circle cx="48" cy="15" r="3" fill="#f59e0b" opacity="0.85" />
      </svg>`
  },
  takbir: {
    title: "Takbiratul Ihram / Takbir",
    hint: "Mengangkat kedua tangan sejajar telinga atau bahu",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="10" y1="56" x2="54" y2="56" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="32" cy="15" r="6" fill="#059669" />
        <path d="M26 24 C26 22, 38 22, 38 24 L37 40 L27 40 Z" fill="#10b981" />
        <path d="M29 40 L28 54 M35 40 L36 54" stroke="#047857" stroke-width="4" stroke-linecap="round" />
        <!-- Kedua tangan terangkat -->
        <path d="M26 26 L18 24 L18 14" fill="none" stroke="#f59e0b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M38 26 L46 24 L46 14" fill="none" stroke="#f59e0b" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  sedekap: {
    title: "Berdiri Bersedekap",
    hint: "Tangan kanan di atas tangan kiri di dada/pusar dengan khusyuk",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="10" y1="56" x2="54" y2="56" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="32" cy="14" r="6" fill="#059669" />
        <path d="M26 23 C26 21, 38 21, 38 23 L38 40 L26 40 Z" fill="#10b981" />
        <path d="M29 40 L28 54 M35 40 L36 54" stroke="#047857" stroke-width="4" stroke-linecap="round" />
        <!-- Lengan bersedekap -->
        <path d="M25 25 L21 31 L34 31" fill="none" stroke="#f59e0b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M39 25 L43 31 L30 31" fill="none" stroke="#d97706" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  rukuk: {
    title: "Gerakan Rukuk",
    hint: "Membungkuk 90° dengan punggung rata dan tangan memegang lutut",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="56" x2="56" y2="56" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <!-- Kepala menghadap bawah -->
        <circle cx="17" cy="28" r="5.8" fill="#059669" />
        <!-- Punggung datar -->
        <path d="M23 28 L43 28" stroke="#10b981" stroke-width="7.5" stroke-linecap="round" />
        <!-- Kaki tegak -->
        <path d="M43 30 L43 54" stroke="#047857" stroke-width="5.5" stroke-linecap="round" />
        <!-- Tangan menyentuh lutut -->
        <path d="M27 30 L33 42 L41 42" fill="none" stroke="#f59e0b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  itidal: {
    title: "Gerakan I'tidal",
    hint: "Bangkit berdiri tegak kembali dari rukuk dengan tenang",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="10" y1="56" x2="54" y2="56" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="32" cy="15" r="6" fill="#059669" />
        <path d="M26 24 C26 22, 38 22, 38 24 L37 40 L27 40 Z" fill="#10b981" />
        <path d="M29 40 L28 54 M35 40 L36 54" stroke="#047857" stroke-width="4" stroke-linecap="round" />
        <path d="M26 26 L21 37 M38 26 L43 37" stroke="#059669" stroke-width="3.2" stroke-linecap="round" />
        <!-- Panah bangkit ke atas -->
        <path d="M50 32 L50 18 M46 22 L50 18 L54 22" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  sujud: {
    title: "Gerakan Sujud",
    hint: "Dahi, telapak tangan, lutut, dan ujung jari kaki menyentuh sajadah",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="6" y1="54" x2="58" y2="54" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <!-- Kepala menyentuh sajadah -->
        <circle cx="17" cy="47" r="5.5" fill="#059669" />
        <!-- Punggung & paha melengkung sujud -->
        <path d="M21 44 Q33 27 43 35 L38 51" fill="none" stroke="#10b981" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Betis ke belakang -->
        <path d="M39 51 L53 51" stroke="#047857" stroke-width="4.5" stroke-linecap="round" />
        <!-- Lengan bertumpu -->
        <path d="M26 39 L24 51 L19 51" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  duduk: {
    title: "Duduk di Antara Dua Sujud",
    hint: "Duduk iftirasy tenang dengan kedua telapak tangan di atas paha",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="54" x2="56" y2="54" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="36" cy="18" r="5.8" fill="#059669" />
        <!-- Badan tegak duduk -->
        <path d="M36 26 L36 43" stroke="#10b981" stroke-width="8" stroke-linecap="round" />
        <!-- Kaki dilipat iftirasy -->
        <path d="M36 45 L21 50 L44 50" fill="none" stroke="#047857" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Tangan di atas paha -->
        <path d="M34 31 L27 42 L22 43" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  tasyahud: {
    title: "Duduk Tahiyat Akhir & Doa",
    hint: "Duduk tawarruk sambil mengarahkan telunjuk kanan saat syahadat",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="54" x2="56" y2="54" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="37" cy="18" r="5.8" fill="#059669" />
        <path d="M37 26 L37 43" stroke="#10b981" stroke-width="8" stroke-linecap="round" />
        <path d="M37 45 L21 50 L46 50" fill="none" stroke="#047857" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Tangan dengan telunjuk menunjuk -->
        <path d="M35 31 L27 41 L17 38" fill="none" stroke="#f59e0b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="15" cy="37" r="2.2" fill="#f59e0b" />
      </svg>`
  },
  salam_kanan: {
    title: "Salam — Menoleh ke Kanan",
    hint: "Ucapkan salam sambil menoleh penuh ke arah kanan",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="54" x2="56" y2="54" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="30" cy="19" r="6" fill="#059669" />
        <path d="M24 28 C24 26, 36 26, 36 28 L38 48 L22 48 Z" fill="#10b981" />
        <!-- Panah menoleh kanan -->
        <path d="M40 19 L54 19 M49 14 L54 19 L49 24" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  salam_kiri: {
    title: "Salam — Menoleh ke Kiri",
    hint: "Ucapkan salam sambil menoleh penuh ke arah kiri",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="54" x2="56" y2="54" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="34" cy="19" r="6" fill="#059669" />
        <path d="M28 28 C28 26, 40 26, 40 28 L42 48 L26 48 Z" fill="#10b981" />
        <!-- Panah menoleh kiri -->
        <path d="M24 19 L10 19 M15 14 L10 19 L15 24" fill="none" stroke="#f59e0b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>`
  },
  dzikir: {
    title: "Dzikir & Doa Setelah Sholat",
    hint: "Duduk tenang sambil berdzikir dan menengadahkan tangan berdoa",
    svg: `
      <svg viewBox="0 0 64 64" class="w-9 h-9" aria-hidden="true">
        <line x1="8" y1="55" x2="56" y2="55" stroke="#10b981" stroke-width="3" stroke-linecap="round" />
        <circle cx="32" cy="17" r="6" fill="#059669" />
        <path d="M25 26 C25 24, 39 24, 39 26 L41 49 L23 49 Z" fill="#10b981" />
        <!-- Kedua tangan menengadah berdoa -->
        <path d="M25 32 L17 34 L24 27 M39 32 L47 34 L40 27" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        <!-- Bintang keberkahan -->
        <circle cx="15" cy="15" r="2.2" fill="#f59e0b" />
        <circle cx="49" cy="15" r="2.2" fill="#f59e0b" />
      </svg>`
  }
};

function getPoseVisual(poseId) {
  return POSE_META[poseId] || POSE_META.sedekap;
}

/* =====================================================================
   MESIN CONFETTI RINGAN (CANVAS)
   ===================================================================== */
let confettiParticles = [];
let confettiRunning = false;

function getConfettiContext() {
  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return null;
  if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  return { canvas, ctx: canvas.getContext("2d") };
}

window.addEventListener("resize", () => {
  const canvas = document.getElementById("confettiCanvas");
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

function spawnConfetti(count = 40) {
  const info = getConfettiContext();
  if (!info) return;
  const colors = ["#10b981", "#f59e0b", "#38bdf8", "#fb7185", "#a78bfa", "#facc15"];

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: Math.random() * info.canvas.width,
      y: -10 - Math.random() * 80,
      w: 7 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4.5,
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      life: 120 + Math.random() * 60
    });
  }

  if (!confettiRunning) {
    confettiRunning = true;
    animateConfetti();
  }
}

function animateConfetti() {
  const info = getConfettiContext();
  if (!info) {
    confettiRunning = false;
    return;
  }
  const { canvas, ctx } = info;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiParticles = confettiParticles.filter(p => p.life > 0 && p.y < canvas.height + 20);
  confettiParticles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;
    p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rot * Math.PI) / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });

  if (confettiParticles.length > 0) {
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}
