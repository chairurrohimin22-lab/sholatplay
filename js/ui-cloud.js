/* =====================================================================
   UI-CLOUD.JS — MENU UTAMA, PROFIL AVATAR, STUDIO GURU (PIN), & CLOUD
   ===================================================================== */

/* =====================================================================
   1. RENDER MENU UTAMA, KARTU PROFIL, RANK, & GRID LEVEL
   ===================================================================== */
function renderMenu() {
  refreshStreakValidity();

  const totalStars = getTotalStars();
  const rankInfo = getRankInfo(totalStars);
  const completedCount = LEVELS.filter(l => state.progress[l.id]?.stars > 0).length;

  document.getElementById("profileAvatarBox").innerHTML = renderAvatarSVG(
    state.profile.color,
    state.profile.accessory
  );
  document.getElementById("profileName").textContent = state.profile.name || "Santri Hebat";
  document.getElementById("profileClassBadge").textContent = `Kelas ${state.profile.grade || "7"}`;

  const rankBadge = document.getElementById("profileRankBadge");
  rankBadge.className = `rank-pill px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${rankInfo.current.bg}`;
  rankBadge.textContent = `${rankInfo.current.icon} ${rankInfo.current.name} • ${rankInfo.current.title}`;

  document.getElementById("profileStreakBadge").textContent = `🔥 ${state.streak.count || 0} Hari`;
  document.getElementById("profileStarsCount").textContent = `${totalStars} ⭐`;

  document.getElementById("rankNextText").textContent = rankInfo.next
    ? `⭐ ${totalStars} / ${rankInfo.next.minStars} menuju ${rankInfo.next.name}`
    : `👑 Rank Tertinggi Tercapai!`;
  document.getElementById("rankProgressBar").style.width = `${rankInfo.pct}%`;

  document.getElementById("menuProgressText").textContent = `${completedCount} / ${LEVELS.length}`;
  document.getElementById("menuProgressBar").style.width = `${(completedCount / LEVELS.length) * 100}%`;

  // Update tombol mode lembar
  const btnShadow = document.getElementById("menuModeShadow");
  const btnBlank = document.getElementById("menuModeBlank");
  if (state.displayMode === "shadow") {
    btnShadow.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-emerald-600 text-white shadow-sm";
    btnBlank.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-slate-600 hover:text-slate-800";
  } else {
    btnBlank.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold transition bg-emerald-600 text-white shadow-sm";
    btnShadow.className = "px-3 py-1.5 rounded-lg text-xs font-extrabold transition text-slate-600 hover:text-slate-800";
  }

  // Update toggle Latin
  const toggleBtn = document.getElementById("menuLatinToggle");
  const knob = document.getElementById("menuLatinKnob");
  toggleBtn.className = `relative w-11 h-6 rounded-full transition-colors duration-200 flex items-center px-0.5 ${state.showLatinOnTiles ? "bg-emerald-500" : "bg-slate-300"}`;
  knob.className = `w-5 h-5 rounded-full bg-white shadow transform transition-transform duration-200 ${state.showLatinOnTiles ? "translate-x-5" : "translate-x-0"}`;

  // Update toggle Speedrun
  const srBtn = document.getElementById("menuSpeedrunToggle");
  const srKnob = document.getElementById("menuSpeedrunKnob");
  srBtn.className = `relative w-11 h-6 rounded-full transition-colors duration-200 flex items-center px-0.5 ${state.speedrunMode ? "bg-amber-500" : "bg-slate-300"}`;
  srKnob.className = `w-5 h-5 rounded-full bg-white shadow transform transition-transform duration-200 ${state.speedrunMode ? "translate-x-5" : "translate-x-0"}`;

  // Render Tab Kategori
  const tabsEl = document.getElementById("categoryTabs");
  tabsEl.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const count = cat.id === "all" ? LEVELS.length : LEVELS.filter(l => l.category === cat.id).length;
    const isActive = state.activeCategory === cat.id;
    const btn = document.createElement("button");
    btn.onclick = () => {
      state.activeCategory = cat.id;
      playSFX("click");
      renderMenu();
    };
    btn.className = `cat-tab px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border-2 flex items-center gap-1.5 shrink-0 ${
      isActive ? "cat-tab-active" : "bg-white/85 hover:bg-white text-slate-700 border-white shadow-sm"
    }`;
    btn.innerHTML = `<span>${cat.icon}</span><span>${cat.label}</span><span class="text-[11px] opacity-80">(${count})</span>`;
    tabsEl.appendChild(btn);
  });

  // Render Grid Level
  const filteredLevels = state.activeCategory === "all"
    ? LEVELS
    : LEVELS.filter(l => l.category === state.activeCategory);

  const grid = document.getElementById("levelGrid");
  grid.innerHTML = "";
  filteredLevels.forEach(lvl => {
    const prog = state.progress[lvl.id];
    const stars = prog ? prog.stars : 0;
    const starStr = stars > 0 ? "⭐".repeat(stars) + "☆".repeat(3 - stars) : "☆☆☆";
    const isBoss = lvl.category === "rakaat";
    const poseInfo = getPoseVisual(lvl.pose || lvl.lines[0].pose);

    const card = document.createElement("button");
    card.onclick = () => {
      playSFX("click");
      openPreLevelModal(lvl.id, false);
    };
    card.className = `${isBoss ? "bg-gradient-to-br from-amber-50 via-[#fbf6e8] to-emerald-50 border-2 border-amber-400 shadow-md" : "mushaf-card"} rounded-3xl p-4 text-left flex flex-col justify-between gap-2.5 hover:-translate-y-1 transition-all duration-200 active:scale-[0.98] group`;
    card.innerHTML = `
      <div class="flex items-start justify-between gap-2 w-full">
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 rounded-2xl ${isBoss ? "bg-gradient-to-br from-amber-500 to-orange-500" : "bg-gradient-to-br from-emerald-500 to-teal-600"} text-white font-display text-lg font-bold flex items-center justify-center shadow-sm shrink-0">
            ${isBoss ? "🏆" : lvl.id}
          </div>
          <div class="w-10 h-10 rounded-2xl bg-white/80 border border-amber-200/80 flex items-center justify-center shrink-0">
            <div class="scale-90">${poseInfo.svg}</div>
          </div>
        </div>
        <div class="flex flex-col items-end">
          <span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${stars > 0 ? "bg-emerald-100 text-emerald-700" : (isBoss ? "bg-amber-200 text-amber-900" : "bg-amber-100 text-amber-800")}">
            ${stars > 0 ? "✓ Selesai" : lvl.badge}
          </span>
          <span class="text-sm mt-1 tracking-wider ${stars > 0 ? "text-amber-500" : "text-slate-300"}">${starStr}</span>
        </div>
      </div>

      <div class="w-full">
        <div class="font-display text-base sm:text-lg font-bold text-slate-800 group-hover:text-emerald-700 transition leading-tight">
          ${lvl.title}
        </div>
        <div class="font-arabic text-xl text-emerald-800/90 mt-1 truncate" dir="rtl">
          ${lvl.lines[0].fullArabic}
        </div>
        <div class="flex items-center justify-between gap-2 mt-1.5 text-[11px] font-bold text-slate-500">
          <span class="truncate">${lvl.desc}</span>
          ${prog && prog.bestTimeMs ? `<span class="shrink-0 text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded-lg border border-sky-200">⏱️ ${formatTimeMs(prog.bestTimeMs)}</span>` : ""}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* =====================================================================
   2. MODAL PROFIL & KUSTOMISASI AVATAR SISWA
   ===================================================================== */
let draftAvatarColor = "#10b981";
let draftAvatarAcc = "peci";

function openProfileModal() {
  playSFX("click");
  draftAvatarColor = state.profile.color || "#10b981";
  draftAvatarAcc = state.profile.accessory || "peci";

  document.getElementById("inputStudentName").value = state.profile.initialized ? state.profile.name : "";
  document.getElementById("selectStudentClass").value = state.profile.grade || "7";

  renderAvatarPickers();
  document.getElementById("modalProfile").classList.remove("hidden");
  document.getElementById("modalProfile").classList.add("flex");
}

function closeProfileModal() {
  document.getElementById("modalProfile").classList.add("hidden");
  document.getElementById("modalProfile").classList.remove("flex");
}

function renderAvatarPickers() {
  const rankInfo = getRankInfo(getTotalStars());
  document.getElementById("avatarPreviewBox").innerHTML = renderAvatarSVG(draftAvatarColor, draftAvatarAcc);
  document.getElementById("avatarRankPreview").textContent = `${rankInfo.current.icon} ${rankInfo.current.name} • ${rankInfo.current.title}`;

  const colorBox = document.getElementById("avatarColorPicker");
  colorBox.innerHTML = "";
  AVATAR_COLORS.forEach(c => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.title = c.label;
    btn.onclick = () => {
      draftAvatarColor = c.hex;
      playSFX("click");
      renderAvatarPickers();
    };
    btn.className = `w-9 h-9 rounded-full border-2 border-white shadow transition ${draftAvatarColor === c.hex ? "avatar-swatch-active" : ""}`;
    btn.style.backgroundColor = c.hex;
    colorBox.appendChild(btn);
  });

  const accBox = document.getElementById("avatarAccPicker");
  accBox.innerHTML = "";
  AVATAR_ACCESSORIES.forEach(acc => {
    const active = draftAvatarAcc === acc.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.onclick = () => {
      draftAvatarAcc = acc.id;
      playSFX("click");
      renderAvatarPickers();
    };
    btn.className = `px-2 py-2 rounded-xl text-xs font-extrabold border-2 transition flex items-center justify-center gap-1 ${
      active
        ? "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm"
        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
    }`;
    btn.innerHTML = `<span>${acc.icon}</span><span>${acc.label}</span>`;
    accBox.appendChild(btn);
  });
}

function saveProfileFromModal() {
  const rawName = (document.getElementById("inputStudentName").value || "").trim();
  const grade = document.getElementById("selectStudentClass").value || "7";

  state.profile = {
    name: rawName || "Santri Hebat",
    grade,
    color: draftAvatarColor,
    accessory: draftAvatarAcc,
    initialized: true
  };
  state.leaderboardFilter = grade;
  saveJSON(STORAGE_KEYS.PROFILE, state.profile);

  closeProfileModal();
  renderMenu();
  showToast("✅", `Profil ${state.profile.name} (Kelas ${grade}) disimpan!`);
  syncMyProgressToCloud(false);
}

/* =====================================================================
   3. KEAMANAN MODE GURU (?guru=1, KETUKAN RAHASIA 5X, & PIN GURU)
   ===================================================================== */
let secretTapCount = 0;
let secretTapTimer = null;

function applyTeacherModeVisibility() {
  const btn = document.getElementById("btnStudioGuru");
  if (!btn) return;
  if (isTeacherModeUrl()) {
    btn.classList.remove("hidden");
    btn.classList.add("flex");
  } else {
    btn.classList.add("hidden");
    btn.classList.remove("flex");
  }
}

function handleSecretTeacherTap() {
  secretTapCount++;
  clearTimeout(secretTapTimer);
  if (secretTapCount >= 5) {
    secretTapCount = 0;
    const btn = document.getElementById("btnStudioGuru");
    if (btn) {
      btn.classList.remove("hidden");
      btn.classList.add("flex");
    }
    openStudioModal();
    return;
  }
  secretTapTimer = setTimeout(() => {
    secretTapCount = 0;
  }, 1500);
}

function openTeacherPinModal() {
  const modal = document.getElementById("modalTeacherPin");
  const input = document.getElementById("inputTeacherPin");
  const err = document.getElementById("teacherPinError");

  if (!modal || !input) {
    const entered = window.prompt("Masukkan PIN Guru:");
    if (entered === String(TEACHER_PIN)) {
      state.teacherUnlocked = true;
      openStudioModal();
    } else if (entered !== null) {
      showToast("🔒", "PIN Guru salah!");
    }
    return;
  }

  input.value = "";
  if (err) err.classList.add("hidden");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  setTimeout(() => input.focus(), 80);
}

function closeTeacherPinModal() {
  const modal = document.getElementById("modalTeacherPin");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

function submitTeacherPin() {
  const input = document.getElementById("inputTeacherPin");
  const err = document.getElementById("teacherPinError");
  const val = (input ? input.value : "").trim();

  if (val === String(TEACHER_PIN)) {
    state.teacherUnlocked = true;
    closeTeacherPinModal();
    showToast("🔓", "Akses Studio Guru dibuka!");
    openStudioModal();
  } else {
    playSFX("wrong");
    if (err) err.classList.remove("hidden");
    if (input) {
      input.value = "";
      input.focus();
    }
  }
}

/* =====================================================================
   4. MODAL STUDIO GURU (AUDIO & PENGATURAN CLOUD)
   ===================================================================== */
function openStudioModal() {
  playSFX("click");
  if (!state.teacherUnlocked) {
    openTeacherPinModal();
    return;
  }
  populateStudioFilter();
  renderStudioList();
  document.getElementById("inputCloudUrl").value = state.cloudUrl || "";
  switchStudioTab("audio");
  document.getElementById("modalStudio").classList.remove("hidden");
  document.getElementById("modalStudio").classList.add("flex");
}

function closeStudioModal() {
  stopRecordingIfAny();
  stopAllSpeech();
  document.getElementById("modalStudio").classList.add("hidden");
  document.getElementById("modalStudio").classList.remove("flex");
}

function switchStudioTab(tab) {
  const tabA = document.getElementById("tabStudioAudio");
  const tabC = document.getElementById("tabStudioCloud");
  const panA = document.getElementById("panelStudioAudio");
  const panC = document.getElementById("panelStudioCloud");

  if (tab === "audio") {
    tabA.className = "px-3.5 py-2 rounded-t-xl text-xs font-extrabold bg-white text-emerald-800 border-t border-x border-emerald-200";
    tabC.className = "px-3.5 py-2 rounded-t-xl text-xs font-extrabold text-emerald-700 hover:bg-white/60";
    panA.classList.remove("hidden");
    panA.classList.add("flex");
    panC.classList.add("hidden");
    panC.classList.remove("flex");
  } else {
    tabC.className = "px-3.5 py-2 rounded-t-xl text-xs font-extrabold bg-white text-emerald-800 border-t border-x border-emerald-200";
    tabA.className = "px-3.5 py-2 rounded-t-xl text-xs font-extrabold text-emerald-700 hover:bg-white/60";
    panC.classList.remove("hidden");
    panC.classList.add("flex");
    panA.classList.add("hidden");
    panA.classList.remove("flex");
  }
}

async function saveCloudUrlFromStudio() {
  const url = (document.getElementById("inputCloudUrl").value || "").trim();
  if (!url || !url.startsWith("https://script.google.com/")) {
    showToast("⚠️", "Masukkan URL Web App Google Apps Script yang valid.");
    return;
  }
  state.cloudUrl = url;
  localStorage.setItem(STORAGE_KEYS.CLOUD_URL, url);
  showToast("⏳", "Mengetes koneksi ke Google Spreadsheet...");

  try {
    const res = await fetch(`${url}?action=ping&t=${Date.now()}`);
    const data = await res.json();
    if (data && data.status === "ok") {
      showToast("✅", "Terhubung ke Google Spreadsheet SholatPlay!");
      syncMyProgressToCloud(false);
    } else {
      showToast("⚠️", "URL merespons tapi format tidak dikenali. Cek Code.gs.");
    }
  } catch (e) {
    showToast("⚠️", "Gagal terhubung. Pastikan Deploy Apps Script akses: Siapa saja (Anyone).");
  }
}

function clearCloudUrlFromStudio() {
  state.cloudUrl = DEFAULT_CLOUD_URL || "";
  localStorage.removeItem(STORAGE_KEYS.CLOUD_URL);
  document.getElementById("inputCloudUrl").value = state.cloudUrl;
  showToast("🗑️", "URL Cloud direset ke default.");
}

/* =====================================================================
   5. SINKRONISASI CLOUD & PAPAN PERINGKAT MULTI-JENJANG (KELAS 7, 8, 9)
   ===================================================================== */
function buildMyProgressPayload() {
  const totalStars = getTotalStars();
  const totalScore = getTotalBestScore();
  const completedLevels = LEVELS.filter(l => state.progress[l.id]?.stars > 0).length;
  const rakaatCount = [26, 27].filter(id => state.progress[id]?.stars > 0).length;
  const rankInfo = getRankInfo(totalStars);

  return {
    action: "syncProgress",
    name: state.profile.name || "Santri Hebat",
    grade: String(state.profile.grade || "7"),
    color: state.profile.color || "#10b981",
    accessory: state.profile.accessory || "peci",
    rankName: `${rankInfo.current.icon} ${rankInfo.current.name}`,
    totalStars,
    totalScore,
    completedLevels,
    rakaatDone: rakaatCount > 0 ? `${rakaatCount}/2 Lulus` : "Belum",
    streak: state.streak.count || 0
  };
}

function updateLocalLeaderboardCache(payload) {
  const local = loadJSON(STORAGE_KEYS.LOCAL_LB, []);
  const key = `${payload.name.toLowerCase()}_${payload.grade}`;
  const idx = local.findIndex(r => `${(r.name || "").toLowerCase()}_${r.grade}` === key);
  if (idx >= 0) {
    local[idx] = {
      ...payload,
      totalStars: Math.max(local[idx].totalStars || 0, payload.totalStars),
      totalScore: Math.max(local[idx].totalScore || 0, payload.totalScore),
      completedLevels: Math.max(local[idx].completedLevels || 0, payload.completedLevels)
    };
  } else {
    local.push(payload);
  }
  saveJSON(STORAGE_KEYS.LOCAL_LB, local);
}

async function syncMyProgressToCloud(showFeedback = false) {
  const payload = buildMyProgressPayload();
  updateLocalLeaderboardCache(payload);

  const url = state.cloudUrl;
  if (!url) {
    if (showFeedback) showToast("ℹ️", "URL Cloud belum diisi. Progres tersimpan di papan peringkat lokal.");
    return;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data && data.status === "ok" && showFeedback) {
      showToast("☁️", "Progres berhasil dikirim ke rekap guru & Papan Peringkat!");
      fetchCloudLeaderboard(false);
    }
  } catch (err) {
    if (showFeedback) showToast("⚠️", "Gagal mengirim ke Cloud. Coba cek koneksi internet.");
  }
}

function openLeaderboardModal() {
  playSFX("click");
  state.leaderboardFilter = state.profile.grade || "7";
  renderLeaderboardTabs();
  document.getElementById("modalLeaderboard").classList.remove("hidden");
  document.getElementById("modalLeaderboard").classList.add("flex");
  fetchCloudLeaderboard(false);
}

function closeLeaderboardModal() {
  document.getElementById("modalLeaderboard").classList.add("hidden");
  document.getElementById("modalLeaderboard").classList.remove("flex");
}

function renderLeaderboardTabs() {
  const tabs = [
    { id: "7", label: "Kelas 7" },
    { id: "8", label: "Kelas 8" },
    { id: "9", label: "Kelas 9" },
    { id: "all", label: "Semua Jenjang" }
  ];
  const box = document.getElementById("lbTabs");
  box.innerHTML = "";
  tabs.forEach(t => {
    const active = state.leaderboardFilter === t.id;
    const btn = document.createElement("button");
    btn.onclick = () => {
      state.leaderboardFilter = t.id;
      playSFX("click");
      renderLeaderboardTabs();
      fetchCloudLeaderboard(false);
    };
    btn.className = `px-3 py-1.5 rounded-xl text-xs font-extrabold transition shrink-0 ${
      active
        ? "bg-amber-500 text-white shadow-sm"
        : "bg-white text-amber-900 border border-amber-200 hover:bg-amber-100"
    }`;
    btn.textContent = t.label;
    box.appendChild(btn);
  });
}

async function fetchCloudLeaderboard(manualRefresh = false) {
  const statusEl = document.getElementById("lbStatusBadge");
  const listEl = document.getElementById("lbList");
  const url = state.cloudUrl;
  const grade = state.leaderboardFilter || "7";

  if (!url) {
    statusEl.textContent = "📱 Mode Lokal (Belum terhubung Google Spreadsheet)";
    renderLocalLeaderboardFallback(grade);
    return;
  }

  statusEl.textContent = "⏳ Memuat Papan Peringkat Global...";
  if (manualRefresh) listEl.innerHTML = `<div class="text-center py-8 text-xs font-bold text-slate-400">Menyegarkan data...</div>`;

  try {
    const res = await fetch(`${url}?action=getLeaderboard&grade=${encodeURIComponent(grade)}&t=${Date.now()}`);
    const data = await res.json();
    if (data && data.status === "ok" && Array.isArray(data.rows)) {
      statusEl.textContent = `☁️ Global Spreadsheet • ${grade === "all" ? "Semua Kelas" : "Kelas " + grade}`;
      renderLeaderboardRows(data.rows);
      return;
    }
    throw new Error("Invalid format");
  } catch (err) {
    statusEl.textContent = "⚠️ Offline / Gagal memuat Cloud (Menampilkan data lokal)";
    renderLocalLeaderboardFallback(grade);
  }
}

function renderLocalLeaderboardFallback(grade) {
  const local = loadJSON(STORAGE_KEYS.LOCAL_LB, []);
  const filtered = grade === "all" ? local : local.filter(r => String(r.grade) === String(grade));
  filtered.sort((a, b) => (b.totalStars - a.totalStars) || (b.totalScore - a.totalScore));
  renderLeaderboardRows(filtered);
}

function renderLeaderboardRows(rows) {
  const listEl = document.getElementById("lbList");
  listEl.innerHTML = "";

  if (!rows || rows.length === 0) {
    listEl.innerHTML = `
      <div class="text-center py-8 px-4">
        <div class="text-4xl mb-2">🌟</div>
        <div class="text-sm font-extrabold text-slate-700">Belum ada data di kelas ini</div>
        <div class="text-xs font-bold text-slate-400 mt-1">Selesaikan minimal 1 level lalu jadilah yang pertama di puncak klasemen!</div>
      </div>
    `;
    return;
  }

  rows.forEach((r, idx) => {
    const pos = idx + 1;
    const medal = pos === 1 ? "🥇" : pos === 2 ? "🥈" : pos === 3 ? "🥉" : `#${pos}`;
    const isMe = (r.name || "").toLowerCase() === (state.profile.name || "").toLowerCase()
      && String(r.grade) === String(state.profile.grade);

    const row = document.createElement("div");
    row.className = `rounded-2xl p-2.5 border-2 flex items-center justify-between gap-2.5 ${
      isMe
        ? "bg-emerald-50 border-emerald-400 shadow-sm"
        : pos <= 3
          ? "bg-amber-50/60 border-amber-200"
          : "bg-slate-50/70 border-slate-200"
    }`;

    row.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-8 text-center font-display text-base font-bold ${pos <= 3 ? "text-amber-600" : "text-slate-400"} shrink-0">
          ${medal}
        </div>
        <div class="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
          ${renderAvatarSVG(r.color || "#10b981", r.accessory || "peci")}
        </div>
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="font-display text-sm sm:text-base font-bold text-slate-800 truncate">${escapeHtml(r.name || "Santri")}</span>
            ${isMe ? `<span class="text-[10px] font-extrabold px-1.5 py-0.5 rounded-full bg-emerald-600 text-white">Kamu</span>` : ""}
          </div>
          <div class="text-[11px] font-bold text-slate-500 flex flex-wrap items-center gap-1.5">
            <span>Kelas ${escapeHtml(String(r.grade || "-"))}</span>
            <span>•</span>
            <span>${escapeHtml(r.rankName || "🥉 Bronze")}</span>
            <span>•</span>
            <span>${r.completedLevels || 0}/31 Lv</span>
          </div>
        </div>
      </div>

      <div class="text-right shrink-0">
        <div class="font-display text-sm sm:text-base font-bold text-amber-600">⭐ ${r.totalStars || 0}</div>
        <div class="text-[11px] font-extrabold text-slate-500">${(r.totalScore || 0).toLocaleString("id-ID")} pts</div>
      </div>
    `;
    listEl.appendChild(row);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* =====================================================================
   6. INISIALISASI APLIKASI SAAT HALAMAN SIAP
   ===================================================================== */
function initApp() {
  applyTeacherModeVisibility();
  refreshStreakValidity();
  loadBundledAudioPack();
  renderMenu();

  if (!state.profile.initialized) {
    setTimeout(() => openProfileModal(), 350);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
