/* =====================================================================
   CONFIG.JS — KONFIGURASI CLOUD, PIN GURU, RANK, AVATAR, & STATE GLOBAL
   ===================================================================== */

// Tempel URL Web App Google Apps Script Anda di sini sebelum upload ke GitHub Pages
const DEFAULT_CLOUD_URL = "";

// PIN untuk membuka Studio Guru (ganti sesuai keinginan Anda sebelum upload ke GitHub Pages)
const TEACHER_PIN = "1234";

// Kunci penyimpanan lokal browser
const STORAGE_KEYS = {
  PROGRESS: "sholatplay_v2_progress",
  PROFILE: "sholatplay_v2_profile",
  STREAK: "sholatplay_v2_streak",
  AUDIO: "sholatplay_custom_audio_v1",
  CLOUD_URL: "sholatplay_v2_cloud_url",
  LOCAL_LB: "sholatplay_v2_local_lb"
};

// Sistem Rank Hafalan (berdasarkan total bintang dari 31 level, maks 93 bintang)
const RANKS = [
  { id: "bronze",   name: "Bronze",   title: "Santri Baru",    icon: "🥉", minStars: 0,  bg: "bg-amber-100 text-amber-900 border-amber-300" },
  { id: "silver",   name: "Silver",   title: "Pejuang Sholat", icon: "🥈", minStars: 10, bg: "bg-slate-200 text-slate-800 border-slate-300" },
  { id: "gold",     name: "Gold",     title: "Ahli Bacaan",    icon: "🥇", minStars: 25, bg: "bg-yellow-100 text-yellow-900 border-yellow-400" },
  { id: "platinum", name: "Platinum", title: "Hafidz Muda",    icon: "💎", minStars: 45, bg: "bg-sky-100 text-sky-900 border-sky-300" },
  { id: "mythic",   name: "Mythic",   title: "Imam Muda",      icon: "👑", minStars: 70, bg: "bg-purple-100 text-purple-900 border-purple-300" }
];

// Pilihan Warna & Aksesori Avatar
const AVATAR_COLORS = [
  { id: "emerald", hex: "#10b981", dark: "#047857", label: "Zamrud" },
  { id: "sky",     hex: "#0ea5e9", dark: "#0369a1", label: "Biru Langit" },
  { id: "indigo",  hex: "#6366f1", dark: "#4338ca", label: "Nila" },
  { id: "violet",  hex: "#8b5cf6", dark: "#6d28d9", label: "Ungu" },
  { id: "rose",    hex: "#f43f5e", dark: "#be123c", label: "Mawar" },
  { id: "amber",   hex: "#f59e0b", dark: "#b45309", label: "Emas" },
  { id: "teal",    hex: "#14b8a6", dark: "#0f766e", label: "Toska" }
];

const AVATAR_ACCESSORIES = [
  { id: "peci",     label: "Peci Hitam", icon: "⬛" },
  { id: "kopiah",   label: "Kopiah Putih", icon: "⬜" },
  { id: "hijab",    label: "Hijab", icon: "🧕" },
  { id: "cap",      label: "Topi Keren", icon: "🧢" },
  { id: "glasses",  label: "Kacamata", icon: "👓" },
  { id: "none",     label: "Polos", icon: "🙂" }
];

// Baca parameter ?kelas=7 / 8 / 9 dari URL (untuk link khusus per jenjang)
function getUrlGradeParam() {
  try {
    const params = new URLSearchParams(window.location.search);
    const k = params.get("kelas");
    if (k === "7" || k === "8" || k === "9") return k;
  } catch (e) {}
  return null;
}

// Cek apakah halaman dibuka dalam Mode Guru (?guru=1)
function isTeacherModeUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const g = (params.get("guru") || "").toLowerCase();
    return g === "1" || g === "true" || g === "yes";
  } catch (e) {}
  return false;
}

// Helper penyimpanan JSON aman
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    showToast("⚠️", "Penyimpanan lokal penuh atau dibatasi browser.");
  }
}

// Profil default siswa
const initialUrlGrade = getUrlGradeParam();
const savedProfile = loadJSON(STORAGE_KEYS.PROFILE, null);
const defaultProfile = savedProfile || {
  name: "Santri Hebat",
  grade: initialUrlGrade || "7",
  color: "#10b981",
  accessory: "peci",
  initialized: false
};
if (initialUrlGrade && savedProfile) {
  defaultProfile.grade = initialUrlGrade;
}

// State Global Aplikasi
const state = {
  activeCategory: "all",
  displayMode: "shadow", // 'shadow' | 'blank'
  showLatinOnTiles: true,
  speedrunMode: false,
  isMuted: false,
  audioSpeed: 1,
  teacherUnlocked: false,

  // Data persisten
  profile: defaultProfile,
  progress: loadJSON(STORAGE_KEYS.PROGRESS, {}),
  streak: loadJSON(STORAGE_KEYS.STREAK, { count: 0, lastDate: "" }),
  customAudio: loadJSON(STORAGE_KEYS.AUDIO, {}),
  cloudUrl: localStorage.getItem(STORAGE_KEYS.CLOUD_URL) || DEFAULT_CLOUD_URL,
  leaderboardFilter: defaultProfile.grade || "7",

  // State Gameplay aktif
  previewLevel: null,
  currentLevel: null,
  activeLineIdx: 0,
  filledInLine: 0,
  totalWords: 0,
  totalFilled: 0,
  maxHearts: 5,
  hearts: 5,
  usedCheckpoint: false,
  score: 0,
  combo: 0,
  maxCombo: 0,
  tiles: [],
  hintedWordIdx: -1,

  // Timer Speedrun
  levelStartTime: 0,
  elapsedMs: 0,
  timerInterval: null,

  // Warm-Up Loop
  warmupLoopActive: false
};

/* =====================================================================
   HELPER RANK, STATISTIK, STREAK, WAKTU, & TOAST
   ===================================================================== */
function getTotalStars() {
  return Object.values(state.progress).reduce((sum, p) => sum + (p.stars || 0), 0);
}

function getTotalBestScore() {
  return Object.values(state.progress).reduce((sum, p) => sum + (p.bestScore || 0), 0);
}

function getRankInfo(totalStars) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (totalStars >= RANKS[i].minStars) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const pct = next
    ? Math.min(100, Math.round(((totalStars - current.minStars) / (next.minStars - current.minStars)) * 100))
    : 100;
  return { current, next, pct, totalStars };
}

function getTodayDateStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getYesterdayDateStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function refreshStreakValidity() {
  const today = getTodayDateStr();
  const yesterday = getYesterdayDateStr();
  if (state.streak.lastDate && state.streak.lastDate !== today && state.streak.lastDate !== yesterday) {
    state.streak.count = 0;
    saveJSON(STORAGE_KEYS.STREAK, state.streak);
  }
}

function recordDailyStreakActivity() {
  const today = getTodayDateStr();
  const yesterday = getYesterdayDateStr();
  if (state.streak.lastDate === today) return false;
  if (state.streak.lastDate === yesterday) {
    state.streak.count = (state.streak.count || 0) + 1;
  } else {
    state.streak.count = 1;
  }
  state.streak.lastDate = today;
  saveJSON(STORAGE_KEYS.STREAK, state.streak);
  return true;
}

function formatTimeMs(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(totalSec / 60)).padStart(2, "0");
  const s = String(totalSec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

let toastTimeout = null;
function showToast(icon, msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  document.getElementById("toastIcon").textContent = icon;
  document.getElementById("toastMsg").textContent = msg;
  el.classList.remove("opacity-0", "pointer-events-none");
  el.classList.add("opacity-100");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.classList.remove("opacity-100");
    el.classList.add("opacity-0", "pointer-events-none");
  }, 2400);
}
