/* =====================================================================
   GAME.JS — PRE-LEVEL WARM-UP, GAMEPLAY INTI, SPEEDRUN, & CHECKPOINT
   ===================================================================== */

let warmupOpenedFromGame = false;

/* =====================================================================
   1. MODAL PRE-LEVEL & WARM-UP ("DENGAR & TIRU")
   ===================================================================== */
function openPreLevelModal(levelId, fromGame = false) {
  const lvl = LEVELS.find(l => l.id === levelId);
  if (!lvl) return;

  stopAllSpeech();
  warmupOpenedFromGame = fromGame;
  state.previewLevel = lvl;

  if (fromGame) {
    pauseLevelTimer();
  }

  // Header & Ilustrasi Gerakan
  const poseInfo = getPoseVisual(lvl.pose || lvl.lines[0].pose);
  document.getElementById("preLevelPoseSvg").innerHTML = poseInfo.svg;
  document.getElementById("preLevelTitle").textContent = `Level ${lvl.id} • ${lvl.title}`;
  document.getElementById("preLevelArabic").textContent = lvl.arabicTitle || "";

  // Info rekor waktu tercepat jika pernah tuntas
  const prog = state.progress[lvl.id];
  const bestTimeEl = document.getElementById("preLevelBestTime");
  if (prog && prog.bestTimeMs) {
    bestTimeEl.textContent = `⏱️ Rekor Tercepatmu: ${formatTimeMs(prog.bestTimeMs)} • ⭐ ${prog.stars}/3`;
  } else {
    bestTimeEl.textContent = `${lvl.lines.length} bagian bacaan • Dengarkan dulu agar makin lancar`;
  }

  // Update tombol kecepatan & loop
  document.getElementById("btnWarmupSpeed").textContent = state.audioSpeed === 1 ? "1x" : "0.75x";
  updateWarmupLoopBtn(false);

  // Render daftar baris bacaan
  const listEl = document.getElementById("warmupLinesList");
  listEl.innerHTML = "";
  lvl.lines.forEach((line, idx) => {
    const linePose = getPoseVisual(line.pose);
    const card = document.createElement("div");
    card.id = `warmup_line_${idx}`;
    card.className = "rounded-2xl p-3 bg-white border-2 border-[#e7dcc0] transition-all flex flex-col gap-1.5";
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <div class="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
            <div class="scale-75">${linePose.svg}</div>
          </div>
          <span class="text-xs font-extrabold text-emerald-800 truncate">${idx + 1}. ${line.label}</span>
        </div>
        <button onclick="playWarmupSingleLine(${idx})" class="px-2.5 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold shrink-0 active:scale-95">
          🔊 Dengar
        </button>
      </div>
      <div class="font-arabic text-xl sm:text-2xl font-bold text-slate-900 text-right leading-loose" dir="rtl">${line.fullArabic}</div>
      <div class="text-xs sm:text-sm font-extrabold text-emerald-800">${line.fullLatin}</div>
      <div class="text-xs font-semibold text-slate-600 italic">"${line.fullMeaning}"</div>
    `;
    listEl.appendChild(card);
  });

  // Sesuaikan tombol footer (dari Menu vs dari tengah Game)
  const btnBlank = document.getElementById("btnLaunchBlank");
  const btnShadow = document.getElementById("btnLaunchShadow");
  if (fromGame) {
    btnBlank.classList.add("hidden");
    btnShadow.textContent = "▶️ Lanjutkan Permainan";
  } else {
    btnBlank.classList.remove("hidden");
    btnShadow.textContent = "▶️ Mulai Susun (Latihan)";
  }

  document.getElementById("modalPreLevel").classList.remove("hidden");
  document.getElementById("modalPreLevel").classList.add("flex");
}

function openWarmupFromGame() {
  if (!state.currentLevel) return;
  playSFX("click");
  openPreLevelModal(state.currentLevel.id, true);
}

function closePreLevelModal() {
  stopAllSpeech();
  updateWarmupLoopBtn(false);
  document.getElementById("modalPreLevel").classList.add("hidden");
  document.getElementById("modalPreLevel").classList.remove("flex");
  if (warmupOpenedFromGame && state.currentLevel) {
    resumeLevelTimer();
  }
  warmupOpenedFromGame = false;
}

function highlightWarmupLine(idx) {
  document.querySelectorAll("#warmupLinesList > div").forEach((el, i) => {
    if (i === idx) {
      el.classList.add("warmup-playing");
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      el.classList.remove("warmup-playing");
    }
  });
}

function playWarmupSingleLine(idx) {
  const lvl = state.previewLevel;
  if (!lvl || !lvl.lines[idx]) return;
  updateWarmupLoopBtn(false);
  highlightWarmupLine(idx);
  const line = lvl.lines[idx];
  speakRecitation(line.id, line.fullArabic, line.fullLatin, true);
}

function updateWarmupLoopBtn(isPlaying) {
  const btn = document.getElementById("btnWarmupLoop");
  if (!btn) return;
  if (isPlaying) {
    btn.className = "px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center gap-1 transition active:scale-95";
    btn.innerHTML = `<span>⏹️</span><span>Stop Loop</span>`;
  } else {
    btn.className = "px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold flex items-center gap-1 transition active:scale-95";
    btn.innerHTML = `<span>🔁</span><span>Putar Loop</span>`;
  }
}

function toggleWarmupLoop() {
  const lvl = state.previewLevel;
  if (!lvl) return;
  if (state.warmupLoopActive) {
    stopAllSpeech();
    updateWarmupLoopBtn(false);
    highlightWarmupLine(-1);
    return;
  }
  updateWarmupLoopBtn(true);
  startWarmupLoop(lvl.lines, (idx) => highlightWarmupLine(idx));
}

function launchLevelFromPreModal(mode) {
  playSFX("click");
  stopAllSpeech();
  updateWarmupLoopBtn(false);
  document.getElementById("modalPreLevel").classList.add("hidden");
  document.getElementById("modalPreLevel").classList.remove("flex");

  if (warmupOpenedFromGame && state.currentLevel) {
    warmupOpenedFromGame = false;
    resumeLevelTimer();
    return;
  }

  if (state.previewLevel) {
    state.displayMode = mode || state.displayMode;
    startLevel(state.previewLevel.id);
  }
}

/* =====================================================================
   2. TIMER SPEEDRUN & PENGHITUNG WAKTU LEVEL
   ===================================================================== */
function startLevelTimer() {
  stopLevelTimer();
  state.elapsedMs = 0;
  state.levelStartTime = Date.now();
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.elapsedMs = Date.now() - state.levelStartTime;
    updateTimerDisplay();
  }, 250);
}

function pauseLevelTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.elapsedMs = Date.now() - state.levelStartTime;
  }
}

function resumeLevelTimer() {
  if (!state.timerInterval && state.currentLevel) {
    state.levelStartTime = Date.now() - state.elapsedMs;
    state.timerInterval = setInterval(() => {
      state.elapsedMs = Date.now() - state.levelStartTime;
      updateTimerDisplay();
    }, 250);
  }
}

function stopLevelTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const pill = document.getElementById("gameTimerPill");
  const val = document.getElementById("gameTimerDisplay");
  if (!pill || !val) return;
  val.textContent = formatTimeMs(state.elapsedMs);
  if (state.speedrunMode) {
    pill.classList.remove("hidden");
    pill.classList.add("flex");
  } else {
    pill.classList.add("hidden");
    pill.classList.remove("flex");
  }
}

/* =====================================================================
   3. PENGATURAN CEPAT (MODE, LATIN, SPEEDRUN, AUDIO)
   ===================================================================== */
function setDisplayMode(mode) {
  state.displayMode = mode;
  playSFX("click");
  if (typeof renderMenu === "function") renderMenu();
  if (state.currentLevel) {
    updateGameTopControls();
    renderMushafSlots();
  }
}

function cycleDisplayMode() {
  setDisplayMode(state.displayMode === "shadow" ? "blank" : "shadow");
  showToast("👁️", state.displayMode === "shadow" ? "Mode Bayangan (Latihan)" : "Mode Kosong (Hafalan Penuh)");
}

function toggleLatinTiles() {
  state.showLatinOnTiles = !state.showLatinOnTiles;
  playSFX("click");
  if (typeof renderMenu === "function") renderMenu();
  if (state.currentLevel) {
    updateGameTopControls();
    renderWordTray();
  }
}

function toggleSpeedrunMode() {
  state.speedrunMode = !state.speedrunMode;
  playSFX("click");
  if (typeof renderMenu === "function") renderMenu();
  updateTimerDisplay();
  showToast("⏱️", state.speedrunMode ? "Mode Speedrun AKTIF! Kejar rekor & bonus skor!" : "Mode Santai aktif");
}

function toggleAudioMute() {
  state.isMuted = !state.isMuted;
  if (state.isMuted) stopAllSpeech();
  updateGameTopControls();
  showToast(state.isMuted ? "🔇" : "🔊", state.isMuted ? "Suara dimatikan" : "Suara diaktifkan");
}

function toggleAudioSpeed() {
  state.audioSpeed = state.audioSpeed === 1 ? 0.75 : 1;
  const label = state.audioSpeed === 1 ? "1x" : "0.75x";
  ["btnSpeedToggle", "victorySpeedBtn", "btnWarmupSpeed"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = label;
  });
  showToast("⏱️", `Kecepatan audio: ${state.audioSpeed === 1 ? "Normal (1x)" : "Pelan (0.75x)"}`);
}

/* =====================================================================
   4. MULAI & RENDER GAMEPLAY INTI (PER BARIS / GERAKAN)
   ===================================================================== */
function startLevel(levelId) {
  const lvl = LEVELS.find(l => l.id === levelId);
  if (!lvl) return;

  stopAllSpeech();
  state.currentLevel = lvl;
  state.activeLineIdx = 0;
  state.filledInLine = 0;
  state.totalWords = lvl.lines.reduce((sum, line) => sum + line.words.length, 0);
  state.totalFilled = 0;
  state.maxHearts = lvl.hearts || 5;
  state.hearts = state.maxHearts;
  state.usedCheckpoint = false;
  state.score = 0;
  state.combo = 0;
  state.maxCombo = 0;
  state.hintedWordIdx = -1;

  buildTilesForActiveLine();

  // Pindah ke layar gameplay
  document.getElementById("screenMenu").classList.add("hidden");
  document.getElementById("screenGame").classList.remove("hidden");
  document.getElementById("screenGame").classList.add("flex");
  document.getElementById("modalVictory").classList.add("hidden");
  document.getElementById("modalVictory").classList.remove("flex");
  document.getElementById("modalGameOver").classList.add("hidden");
  document.getElementById("modalGameOver").classList.remove("flex");

  document.getElementById("mushafHeaderIndo").textContent = lvl.title;
  document.getElementById("mushafHeaderArab").textContent = lvl.arabicTitle || "";
  document.getElementById("gameLevelTitle").textContent = `Level ${lvl.id} • ${lvl.title}`;
  document.getElementById("gameLevelTitleMobile").textContent = `Lv.${lvl.id} • ${lvl.title}`;

  startLevelTimer();
  updateGameTopControls();
  renderMushafSlots();
  renderComposedBox(false);
  renderWordTray();
}

function buildTilesForActiveLine() {
  const lvl = state.currentLevel;
  const line = lvl.lines[state.activeLineIdx];
  if (!line) return;

  const lineArabicSet = new Set(line.words.map(w => w.arabic));
  const wordTiles = line.words.map((w, i) => ({
    uid: `l${state.activeLineIdx}_w${i}`,
    key: w.key,
    arabic: w.arabic,
    latin: w.latin,
    used: false,
    isDistractor: false
  }));

  // Ambil maksimal 2 kata pengecoh yang tidak bentrok dengan baris aktif
  const candidateDistractors = [];
  (lvl.distractors || []).forEach(d => {
    if (!lineArabicSet.has(d.arabic)) candidateDistractors.push(d);
  });

  if (candidateDistractors.length < 2 && lvl.lines.length > 1) {
    lvl.lines.forEach((otherLine, oIdx) => {
      if (oIdx === state.activeLineIdx) return;
      otherLine.words.forEach(w => {
        if (!lineArabicSet.has(w.arabic) && !candidateDistractors.some(c => c.arabic === w.arabic)) {
          candidateDistractors.push({ key: w.key, arabic: w.arabic, latin: w.latin });
        }
      });
    });
  }

  const chosenDistractors = shuffleArray(candidateDistractors).slice(0, 2).map((d, i) => ({
    uid: `l${state.activeLineIdx}_d${i}`,
    key: d.key,
    arabic: d.arabic,
    latin: d.latin,
    used: false,
    isDistractor: true
  }));

  state.tiles = shuffleArray([...wordTiles, ...chosenDistractors]);
}

function updateGameTopControls() {
  // Nyawa
  const heartsEl = document.getElementById("heartsContainer");
  heartsEl.innerHTML = "";
  if (state.maxHearts <= 5) {
    for (let i = 0; i < state.maxHearts; i++) {
      const span = document.createElement("span");
      span.textContent = i < state.hearts ? "❤️" : "🤍";
      span.className = i < state.hearts ? "transition-transform" : "opacity-45";
      heartsEl.appendChild(span);
    }
  } else {
    heartsEl.innerHTML = `<span class="px-2 py-0.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-extrabold">❤️ ${state.hearts}/${state.maxHearts}</span>`;
  }

  // Skor & Progress bar
  document.getElementById("scoreDisplay").textContent = state.score;
  const pct = state.totalWords ? (state.totalFilled / state.totalWords) * 100 : 0;
  document.getElementById("gameProgressBar").style.width = `${pct}%`;
  document.getElementById("gameProgressBarMobile").style.width = `${pct}%`;

  // Panel Visual Gerakan Sholat + Step Counter
  const lvl = state.currentLevel;
  if (lvl) {
    const curLine = lvl.lines[Math.min(state.activeLineIdx, lvl.lines.length - 1)];
    const poseInfo = getPoseVisual(curLine.pose || lvl.pose);
    document.getElementById("mushafPoseBox").innerHTML = poseInfo.svg;
    document.getElementById("mushafStepLabel").textContent = curLine.label || poseInfo.title;
    document.getElementById("mushafPoseHint").textContent = poseInfo.hint;
    document.getElementById("mushafStepCount").textContent = `${Math.min(state.activeLineIdx + 1, lvl.lines.length)} / ${lvl.lines.length}`;
  }

  // Tombol toggle cepat
  const btnMode = document.getElementById("btnQuickMode");
  btnMode.textContent = state.displayMode === "shadow" ? "👁️" : "⬜";
  btnMode.title = state.displayMode === "shadow" ? "Mode Bayangan (Klik untuk Kosong)" : "Mode Kosong (Klik untuk Bayangan)";

  const btnLatin = document.getElementById("btnQuickLatin");
  btnLatin.className = state.showLatinOnTiles
    ? "px-2 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs transition active:scale-95 border border-emerald-200"
    : "px-2 py-1.5 rounded-xl bg-slate-100 text-slate-400 font-extrabold text-xs transition active:scale-95 border border-slate-200 line-through";

  const btnAudio = document.getElementById("btnQuickAudio");
  btnAudio.textContent = state.isMuted ? "🔇" : "🔊";
  btnAudio.className = state.isMuted
    ? "w-8 h-8 rounded-xl bg-rose-100 text-rose-700 font-extrabold text-xs flex items-center justify-center transition active:scale-95 border border-rose-200"
    : "w-8 h-8 rounded-xl bg-sky-100 text-sky-800 font-extrabold text-xs flex items-center justify-center transition active:scale-95 border border-sky-200";

  // Badge sisa kata
  const curLine = lvl ? lvl.lines[state.activeLineIdx] : null;
  const remLine = curLine ? (curLine.words.length - state.filledInLine) : 0;
  const remTotal = state.totalWords - state.totalFilled;
  document.getElementById("remainingWordsBadge").textContent =
    remTotal > 0 ? `Baris ini: sisa ${remLine} kata` : "Selesai! 🎉";
}

function renderMushafSlots(justFilledWordIdx = -1) {
  const container = document.getElementById("mushafSlots");
  container.innerHTML = "";
  const lvl = state.currentLevel;
  if (!lvl) return;

  let activeLineEl = null;

  lvl.lines.forEach((line, lineIdx) => {
    const isLineDone = lineIdx < state.activeLineIdx;
    const isLineActive = lineIdx === state.activeLineIdx;

    // Untuk level super panjang (1 Rakaat), tampilkan jendela baris agar ringan di HP
    if (lvl.lines.length > 8 && (lineIdx < state.activeLineIdx - 2 || lineIdx > state.activeLineIdx + 2)) {
      return;
    }

    const lineWrapper = document.createElement("div");
    lineWrapper.className = `flex flex-col gap-1.5 transition-all ${
      isLineActive && lvl.lines.length > 1
        ? "line-box-active"
        : isLineDone
          ? "line-box-done"
          : "line-box-upcoming"
    }`;
    if (isLineActive) activeLineEl = lineWrapper;

    if (lvl.lines.length > 1) {
      const label = document.createElement("div");
      label.className = `text-[11px] font-extrabold uppercase tracking-wider text-center ${
        isLineActive ? "text-amber-800" : isLineDone ? "text-emerald-700" : "text-slate-400"
      }`;
      label.textContent = `${isLineDone ? "✓ " : ""}${line.label}`;
      lineWrapper.appendChild(label);
    }

    const row = document.createElement("div");
    row.className = "flex flex-wrap items-center justify-center gap-1.5 sm:gap-2";
    row.setAttribute("dir", "rtl");

    line.words.forEach((w, wIdx) => {
      const isFilled = isLineDone || (isLineActive && wIdx < state.filledInLine);
      const isActiveSlot = isLineActive && wIdx === state.filledInLine;
      const isHinted = isLineActive && wIdx === state.hintedWordIdx;

      const slot = document.createElement("div");
      slot.className = "slot-box rounded-2xl px-2.5 py-1.5 sm:px-3 sm:py-2 min-w-[68px] sm:min-w-[82px] text-center flex flex-col items-center justify-center";

      if (isFilled) {
        slot.classList.add("bg-white/95", "border", "border-emerald-200", "shadow-sm");
        if (isLineActive && wIdx === justFilledWordIdx) slot.classList.add("slot-filled-pop");
        slot.innerHTML = `
          <div class="font-arabic text-xl sm:text-2xl font-bold text-slate-900 leading-snug">${w.arabic}</div>
          <div class="text-[10px] sm:text-xs font-extrabold text-emerald-800 mt-0.5">${w.latin}</div>
        `;
      } else if (isActiveSlot) {
        slot.classList.add("slot-active");
        if (state.displayMode === "shadow" || isHinted) {
          slot.innerHTML = `
            <div class="font-arabic text-xl sm:text-2xl font-bold text-amber-900/45 leading-snug">${w.arabic}</div>
            <div class="text-[10px] sm:text-xs font-extrabold text-amber-800/55 mt-0.5">${w.latin}</div>
          `;
        } else {
          slot.innerHTML = `
            <div class="font-display text-lg sm:text-xl font-bold text-amber-500 py-0.5">?</div>
            <div class="text-[10px] font-extrabold text-amber-600/80">isi di sini</div>
          `;
        }
      } else {
        if (state.displayMode === "shadow") {
          slot.classList.add("bg-transparent", "border", "border-transparent");
          slot.innerHTML = `
            <div class="font-arabic text-xl sm:text-2xl font-bold text-slate-700 slot-shadow-text leading-snug">${w.arabic}</div>
            <div class="text-[10px] sm:text-xs font-bold text-slate-600 slot-shadow-text mt-0.5">${w.latin}</div>
          `;
        } else {
          slot.classList.add("slot-blank");
          slot.innerHTML = `
            <div class="font-display text-base sm:text-lg font-bold text-slate-300 py-0.5">?</div>
            <div class="text-[10px] font-bold text-slate-300">•••</div>
          `;
        }
      }

      row.appendChild(slot);
    });

    lineWrapper.appendChild(row);
    container.appendChild(lineWrapper);
  });

  if (activeLineEl) {
    requestAnimationFrame(() => {
      activeLineEl.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

function renderComposedBox(highlightLast = false) {
  const latinEl = document.getElementById("composedLatin");
  const meaningEl = document.getElementById("composedMeaning");
  const lvl = state.currentLevel;
  if (!lvl) return;

  const curLine = lvl.lines[Math.min(state.activeLineIdx, lvl.lines.length - 1)];

  if (state.filledInLine === 0) {
    if (state.activeLineIdx > 0) {
      const prevLine = lvl.lines[state.activeLineIdx - 1];
      latinEl.innerHTML = `<span class="text-emerald-700 text-xs font-extrabold">[${prevLine.label} ✓]</span> ${prevLine.fullLatin}`;
      meaningEl.innerHTML = `<span class="text-emerald-700 font-bold">Arti:</span> "${prevLine.fullMeaning}"`;
    } else {
      latinEl.innerHTML = `<span class="text-slate-400 font-semibold italic text-xs sm:text-sm">Susun kata di bawah untuk melihat bacaan Latin dan artinya...</span>`;
      meaningEl.innerHTML = "";
    }
    return;
  }

  const filledWords = curLine.words.slice(0, state.filledInLine);
  const latinHTML = filledWords.map((w, i) => {
    const isLast = highlightLast && i === filledWords.length - 1;
    return `<span class="${isLast ? "highlight-new" : ""}">${w.latin}</span>`;
  }).join(" ");
  latinEl.innerHTML = latinHTML;

  if (state.filledInLine === curLine.words.length) {
    meaningEl.innerHTML = `<span class="text-emerald-700 font-bold">Arti:</span> "${curLine.fullMeaning}"`;
  } else {
    const meaningHTML = filledWords.map((w, i) => {
      const isLast = highlightLast && i === filledWords.length - 1;
      return `<span class="${isLast ? "highlight-new" : ""}">${w.meaning}</span>`;
    }).join(" ");
    meaningEl.innerHTML = `<span class="text-emerald-700 font-bold">Arti:</span> "${meaningHTML}..."`;
  }
}

function renderWordTray() {
  const tray = document.getElementById("wordTray");
  tray.innerHTML = "";

  state.tiles.forEach((tile) => {
    const btn = document.createElement("button");
    btn.id = `tile_${tile.uid}`;
    btn.disabled = tile.used;
    btn.onclick = () => handleTileTap(tile, btn);
    btn.className = `word-tile rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 min-w-[76px] sm:min-w-[90px] flex flex-col items-center justify-center ${tile.used ? "used" : ""}`;
    btn.innerHTML = `
      <span class="font-arabic text-xl sm:text-2xl font-bold text-slate-900 leading-snug">${tile.arabic}</span>
      ${state.showLatinOnTiles ? `<span class="text-[11px] sm:text-xs font-extrabold text-slate-600 mt-0.5">${tile.latin}</span>` : ""}
    `;
    tray.appendChild(btn);
  });
}

/* =====================================================================
   5. LOGIKA KETUK KATA, CHECKPOINT, PETUNJUK & KEMENANGAN
   ===================================================================== */
function handleTileTap(tile, btnEl) {
  const lvl = state.currentLevel;
  if (!lvl || tile.used || state.activeLineIdx >= lvl.lines.length) return;

  const curLine = lvl.lines[state.activeLineIdx];
  const target = curLine.words[state.filledInLine];
  if (!target) return;

  if (tile.arabic === target.arabic) {
    tile.used = true;
    btnEl.classList.add("used");
    btnEl.disabled = true;

    const filledIdx = state.filledInLine;
    state.filledInLine++;
    state.totalFilled++;
    state.hintedWordIdx = -1;
    state.combo++;
    if (state.combo > state.maxCombo) state.maxCombo = state.combo;

    state.score += 100 * state.combo;

    playSFX("correct", state.combo);
    updateGameTopControls();
    renderMushafSlots(filledIdx);
    renderComposedBox(true);

    if (state.combo >= 2) {
      showComboBadge(state.combo);
      spawnConfetti(16);
    }

    const isLineDone = state.filledInLine === curLine.words.length;
    const isLastLine = state.activeLineIdx === lvl.lines.length - 1;

    if (isLineDone && isLastLine) {
      stopLevelTimer();
      setTimeout(() => {
        speakRecitation(curLine.id, curLine.fullArabic, curLine.fullLatin);
      }, 280);
      setTimeout(() => {
        triggerVictory();
      }, 920);
    } else if (isLineDone) {
      speakRecitation(curLine.id, curLine.fullArabic, curLine.fullLatin);
      const nextLine = lvl.lines[state.activeLineIdx + 1];
      showToast("✨", `Selesai! Lanjut: ${nextLine.label}`);

      setTimeout(() => {
        if (!state.currentLevel || state.currentLevel.id !== lvl.id) return;
        state.activeLineIdx++;
        state.filledInLine = 0;
        buildTilesForActiveLine();
        updateGameTopControls();
        renderMushafSlots();
        renderComposedBox(false);
        renderWordTray();
      }, 650);
    } else {
      speakRecitation(target.key, target.arabic, target.latin);
    }
  } else {
    // Salah ketuk
    state.combo = 0;
    state.hearts = Math.max(0, state.hearts - 1);
    playSFX("wrong");
    updateGameTopControls();

    btnEl.classList.remove("wrong-shake");
    void btnEl.offsetWidth;
    btnEl.classList.add("wrong-shake");
    setTimeout(() => btnEl.classList.remove("wrong-shake"), 450);

    showToast("😅", "Ups, coba perhatikan urutan bacaannya!");

    if (state.hearts <= 0) {
      pauseLevelTimer();
      setTimeout(() => showGameOverModal(), 400);
    }
  }
}

function showGameOverModal() {
  const lvl = state.currentLevel;
  const btnCk = document.getElementById("btnResumeCheckpoint");
  const msgEl = document.getElementById("gameOverMsg");

  if (lvl && lvl.allowCheckpoint && state.activeLineIdx > 0) {
    const curLine = lvl.lines[state.activeLineIdx];
    btnCk.classList.remove("hidden");
    btnCk.textContent = `🚩 Lanjut dari "${curLine.label}" (Maks 2⭐)`;
    msgEl.textContent = "Kamu sudah berjuang jauh! Kamu bisa melanjutkan dari bagian terakhir tanpa mengulang dari awal.";
  } else {
    btnCk.classList.add("hidden");
    msgEl.textContent = "Jangan menyerah ya! Yuk coba ulangi lagi pelan-pelan atau gunakan tombol 🎧 untuk mendengar dulu.";
  }

  document.getElementById("modalGameOver").classList.remove("hidden");
  document.getElementById("modalGameOver").classList.add("flex");
}

function resumeFromCheckpoint() {
  const lvl = state.currentLevel;
  if (!lvl) return;
  playSFX("click");

  // Kembalikan progres baris aktif ke awal baris tersebut agar bersih
  state.totalFilled = Math.max(0, state.totalFilled - state.filledInLine);
  state.filledInLine = 0;
  state.usedCheckpoint = true;
  state.hearts = Math.max(3, Math.ceil(state.maxHearts / 2));
  state.combo = 0;
  state.hintedWordIdx = -1;

  buildTilesForActiveLine();

  document.getElementById("modalGameOver").classList.add("hidden");
  document.getElementById("modalGameOver").classList.remove("flex");

  resumeLevelTimer();
  updateGameTopControls();
  renderMushafSlots();
  renderComposedBox(false);
  renderWordTray();
  showToast("🚩", "Melanjutkan dari Checkpoint! Semangat!");
}

function useHint() {
  const lvl = state.currentLevel;
  if (!lvl || state.activeLineIdx >= lvl.lines.length) return;
  const curLine = lvl.lines[state.activeLineIdx];
  const target = curLine.words[state.filledInLine];
  if (!target) return;

  state.hintedWordIdx = state.filledInLine;
  renderMushafSlots();
  speakRecitation(target.key, target.arabic, target.latin);
  showToast("💡", `Petunjuk: "${target.latin}" (${target.meaning})`);
}

function showComboBadge(combo) {
  const anchor = document.getElementById("comboAnchor");
  const badge = document.createElement("div");
  badge.className = "combo-float px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-display font-bold text-sm sm:text-base shadow-lg border-2 border-white whitespace-nowrap";
  badge.textContent = `🔥 Combo x${combo}!`;
  anchor.innerHTML = "";
  anchor.appendChild(badge);
}

function playActiveLineAudio() {
  const lvl = state.currentLevel;
  if (!lvl) return;
  const curLine = lvl.lines[Math.min(state.activeLineIdx, lvl.lines.length - 1)];
  speakRecitation(curLine.id, curLine.fullArabic, curLine.fullLatin, true);
}

function playCurrentFullAudio() {
  const lvl = state.currentLevel;
  if (!lvl) return;
  speakLinesSequentially(lvl.lines, true);
}

function playComposedAudio() {
  const lvl = state.currentLevel;
  if (!lvl) return;
  const curLine = lvl.lines[Math.min(state.activeLineIdx, lvl.lines.length - 1)];
  if (state.filledInLine === 0) {
    if (state.activeLineIdx > 0) {
      const prev = lvl.lines[state.activeLineIdx - 1];
      speakRecitation(prev.id, prev.fullArabic, prev.fullLatin, true);
    } else {
      playActiveLineAudio();
    }
    return;
  }
  if (state.filledInLine === curLine.words.length) {
    speakRecitation(curLine.id, curLine.fullArabic, curLine.fullLatin, true);
    return;
  }
  const words = curLine.words.slice(0, state.filledInLine);
  speakRecitation(null, words.map(w => w.arabic).join(" "), words.map(w => w.latin).join(" "), true);
}

function triggerVictory() {
  const lvl = state.currentLevel;
  if (!lvl) return;

  const prevRank = getRankInfo(getTotalStars()).current;

  // Hitung bintang (Checkpoint membatasi maks 2 bintang)
  const ratio = state.hearts / state.maxHearts;
  let stars = ratio >= 0.75 ? 3 : (ratio >= 0.4 ? 2 : 1);
  if (state.usedCheckpoint) stars = Math.min(stars, 2);

  // Bonus kecepatan khusus Mode Speedrun
  const elapsedSec = Math.max(1, Math.round(state.elapsedMs / 1000));
  const targetSec = Math.max(10, state.totalWords * 3);
  let speedBonus = 0;
  if (state.speedrunMode && elapsedSec <= targetSec) {
    speedBonus = Math.round((targetSec - elapsedSec) * 15);
    state.score += speedBonus;
  }

  // Simpan progres & rekor waktu
  const prev = state.progress[lvl.id] || { stars: 0, bestScore: 0, bestTimeMs: 0 };
  const isNewRecordTime = !prev.bestTimeMs || state.elapsedMs < prev.bestTimeMs;
  state.progress[lvl.id] = {
    stars: Math.max(prev.stars, stars),
    bestScore: Math.max(prev.bestScore, state.score),
    bestTimeMs: isNewRecordTime ? state.elapsedMs : prev.bestTimeMs
  };
  saveJSON(STORAGE_KEYS.PROGRESS, state.progress);

  // Catat Daily Streak
  const streakAdded = recordDailyStreakActivity();

  // Cek apakah Naik Rank
  const newRank = getRankInfo(getTotalStars()).current;
  const didRankUp = newRank.id !== prevRank.id;

  playSFX(didRankUp ? "rankup" : "victory");
  spawnConfetti(didRankUp ? 140 : 90);

  // Tampilkan Modal Kemenangan
  document.getElementById("victoryStars").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
  document.getElementById("victorySubtitle").textContent = `Level ${lvl.id} — ${lvl.title} Selesai`;
  document.getElementById("victoryScore").textContent = state.score;
  document.getElementById("victoryCombo").textContent = `x${state.maxCombo}`;
  document.getElementById("victoryTimeVal").textContent = formatTimeMs(state.elapsedMs);

  const rankBanner = document.getElementById("victoryRankUp");
  const notices = [];
  if (didRankUp) notices.push(`🎉 NAIK RANK: ${newRank.icon} ${newRank.name} (${newRank.title})!`);
  if (streakAdded) notices.push(`🔥 Daily Streak: ${state.streak.count} Hari!`);
  if (speedBonus > 0) notices.push(`⚡ Bonus Speedrun +${speedBonus} poin!`);
  if (isNewRecordTime && prev.bestTimeMs) notices.push(`⏱️ Rekor Waktu Baru!`);

  if (notices.length > 0) {
    rankBanner.classList.remove("hidden");
    rankBanner.innerHTML = notices.join("<br/>");
  } else {
    rankBanner.classList.add("hidden");
  }

  // Ringkasan Bacaan
  if (lvl.lines.length <= 4) {
    document.getElementById("victoryFullArabic").innerHTML = lvl.lines.map(l => l.fullArabic).join("<br/>");
    document.getElementById("victoryFullLatin").innerHTML = lvl.lines.map(l => l.fullLatin).join("<br/>");
    document.getElementById("victoryFullMeaning").innerHTML = lvl.lines.map(l => `"${l.fullMeaning}"`).join("<br/>");
  } else {
    document.getElementById("victoryFullArabic").innerHTML = lvl.lines.map(l =>
      `<div class="text-[11px] font-sans font-extrabold text-emerald-700 mt-1.5" dir="ltr">${l.label}</div><div>${l.fullArabic}</div>`
    ).join("");
    document.getElementById("victoryFullLatin").innerHTML = lvl.lines.map(l => `• ${l.fullLatin}`).join("<br/>");
    document.getElementById("victoryFullMeaning").innerHTML = lvl.lines.map(l => `• "${l.fullMeaning}"`).join("<br/>");
  }

  const nextBtn = document.getElementById("btnNextLevel");
  nextBtn.textContent = lvl.id < LEVELS.length ? `Lanjut Level ${lvl.id + 1} →` : "🏆 Semua Level Selesai!";

  document.getElementById("modalVictory").classList.remove("hidden");
  document.getElementById("modalVictory").classList.add("flex");

  // Sinkronisasi otomatis ke Papan Peringkat Lokal & Google Spreadsheet (background)
  if (typeof syncMyProgressToCloud === "function") {
    syncMyProgressToCloud(false);
  }
}

function replayInBlankMode() {
  state.displayMode = "blank";
  startLevel(state.currentLevel.id);
  showToast("⬜", "Mode Kosong aktif! Uji hafalan penuhmu.");
}

function restartCurrentLevel() {
  if (state.currentLevel) startLevel(state.currentLevel.id);
}

function goToNextLevel() {
  if (!state.currentLevel) return;
  if (state.currentLevel.id < LEVELS.length) {
    openPreLevelModal(state.currentLevel.id + 1, false);
    document.getElementById("modalVictory").classList.add("hidden");
    document.getElementById("modalVictory").classList.remove("flex");
  } else {
    exitToMenu();
  }
}

function exitToMenu() {
  stopAllSpeech();
  stopLevelTimer();
  state.currentLevel = null;
  document.getElementById("screenGame").classList.add("hidden");
  document.getElementById("screenGame").classList.remove("flex");
  document.getElementById("modalVictory").classList.add("hidden");
  document.getElementById("modalVictory").classList.remove("flex");
  document.getElementById("modalGameOver").classList.add("hidden");
  document.getElementById("modalGameOver").classList.remove("flex");
  document.getElementById("screenMenu").classList.remove("hidden");
  if (typeof renderMenu === "function") renderMenu();
}
