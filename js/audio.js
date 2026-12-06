/* =====================================================================
   AUDIO.JS — SFX GAME, PELAFALAN 4 LAPIS (MP3 + JSON + TTS), & STUDIO
   Urutan prioritas pelafalan:
   1. Custom Audio Guru di browser (rekam / unggah / impor JSON / audio-pack.json)
   2. File MP3 lokal di folder `audio/{audioKey}.mp3` (siap GitHub Pages)
   3. Online Arabic TTS (otomatis)
   4. Web Speech API Fallback (Arab / Indonesia)
   ===================================================================== */

let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playSFX(type, comboLevel = 1) {
  if (state.isMuted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  if (type === "correct") {
    const baseFreq = 523.25 * Math.pow(1.06, Math.min(comboLevel - 1, 8));
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.11);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.23);
  } else if (type === "wrong") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.18);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.24);
  } else if (type === "victory" || type === "rankup") {
    const notes = type === "rankup"
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
      : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.connect(g);
      g.connect(ctx.destination);
      const t = now + i * 0.095;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.start(t);
      o.stop(t + 0.36);
    });
  } else if (type === "click") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, now);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.start(now);
    osc.stop(now + 0.07);
  }
}

/* =====================================================================
   SISTEM AUDIO PELAFALAN 4 LAPIS + ANTREAN SEKUENSIAL + WARM-UP LOOP
   ===================================================================== */
let activeAudioEl = null;
let queueToken = 0;
const missingLocalMp3 = new Set(); // Cache agar file .mp3 yang belum ada tidak dicoba berulang kali

function stopAllSpeech() {
  queueToken++;
  state.warmupLoopActive = false;
  if (activeAudioEl) {
    try {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.src = "";
    } catch (e) {}
    activeAudioEl = null;
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}

// Opsional untuk GitHub Pages: jika guru menaruh file `audio/audio-pack.json`, otomatis dimuat!
async function loadBundledAudioPack() {
  try {
    const res = await fetch("audio/audio-pack.json", { cache: "no-cache" });
    if (!res.ok) return;
    const pack = await res.json();
    if (pack && typeof pack === "object") {
      let added = 0;
      Object.keys(pack).forEach(k => {
        if (!state.customAudio[k] && typeof pack[k] === "string" && pack[k].startsWith("data:audio")) {
          state.customAudio[k] = pack[k];
          added++;
        }
      });
      if (added > 0) console.log(`[SholatPlay] Memuat ${added} audio guru dari audio/audio-pack.json`);
    }
  } catch (e) {
    // Normal jika belum ada audio-pack.json atau dibuka via file:// lokal
  }
}

function playLocalMp3Attempt(audioKey, myToken) {
  return new Promise((resolve) => {
    if (!audioKey || missingLocalMp3.has(audioKey) || myToken !== queueToken) {
      return resolve(false);
    }
    const audio = new Audio(`audio/${audioKey}.mp3`);
    audio.playbackRate = state.audioSpeed;
    activeAudioEl = audio;

    let started = false;
    const fail = () => {
      if (!started) {
        missingLocalMp3.add(audioKey);
        try { audio.pause(); } catch (e) {}
        resolve(false);
      }
    };

    const timer = setTimeout(fail, 900);

    audio.onplaying = () => {
      started = true;
      clearTimeout(timer);
    };
    audio.onended = () => {
      clearTimeout(timer);
      resolve(true);
    };
    audio.onerror = () => {
      clearTimeout(timer);
      fail();
    };

    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        clearTimeout(timer);
        fail();
      });
    }
  });
}

function playOnlineTtsAttempt(arabicText, myToken) {
  return new Promise((resolve) => {
    if (!arabicText || myToken !== queueToken) return resolve(false);
    try {
      const encoded = encodeURIComponent(arabicText);
      const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=ar&client=tw-ob&q=${encoded}`;
      const audio = new Audio();
      audio.referrerPolicy = "no-referrer";
      audio.playbackRate = state.audioSpeed;
      audio.src = ttsUrl;
      activeAudioEl = audio;

      let started = false;
      const fail = () => {
        if (!started) {
          try { audio.pause(); } catch (e) {}
          resolve(false);
        }
      };

      const timer = setTimeout(fail, 1800);

      audio.onplaying = () => {
        started = true;
        clearTimeout(timer);
      };
      audio.onended = () => {
        clearTimeout(timer);
        resolve(true);
      };
      audio.onerror = () => {
        clearTimeout(timer);
        fail();
      };

      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          clearTimeout(timer);
          fail();
        });
      }
    } catch (e) {
      resolve(false);
    }
  });
}

function fallbackWebSpeech(arabicText, latinText, myToken) {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window) || myToken !== queueToken) {
      return resolve();
    }
    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices() || [];
      const arVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("ar"));

      const utter = new SpeechSynthesisUtterance();
      utter.rate = state.audioSpeed === 0.75 ? 0.72 : 0.92;

      if (arVoice) {
        utter.voice = arVoice;
        utter.lang = arVoice.lang;
        utter.text = arabicText;
      } else {
        const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("id"));
        if (idVoice) utter.voice = idVoice;
        utter.lang = "id-ID";
        utter.text = (latinText || "").replace(/'/g, "");
      }
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    } catch (e) {
      resolve();
    }
  });
}

async function speakSinglePromise(audioKey, arabicText, latinText, myToken) {
  if (myToken !== queueToken) return;

  // Lapisan 1: Custom Audio Guru di browser (rekaman / unggah / paket JSON)
  if (audioKey && state.customAudio[audioKey]) {
    const ok = await new Promise((resolve) => {
      const audio = new Audio(state.customAudio[audioKey]);
      audio.playbackRate = state.audioSpeed;
      activeAudioEl = audio;
      audio.onended = () => resolve(true);
      audio.onerror = () => resolve(false);
      const p = audio.play();
      if (p && typeof p.catch === "function") p.catch(() => resolve(false));
    });
    if (ok || myToken !== queueToken) return;
  }

  // Lapisan 2: File MP3 lokal di folder audio/{audioKey}.mp3
  if (audioKey && !missingLocalMp3.has(audioKey)) {
    const okLocal = await playLocalMp3Attempt(audioKey, myToken);
    if (okLocal || myToken !== queueToken) return;
  }

  // Lapisan 3: Online Arabic TTS
  const okTts = await playOnlineTtsAttempt(arabicText, myToken);
  if (okTts || myToken !== queueToken) return;

  // Lapisan 4: Web Speech API Fallback
  await fallbackWebSpeech(arabicText, latinText, myToken);
}

function speakRecitation(audioKey, arabicText, latinText, forcePlay = false) {
  if (state.isMuted && !forcePlay) return;
  stopAllSpeech();
  const myToken = queueToken;
  speakSinglePromise(audioKey, arabicText, latinText, myToken);
}

async function speakLinesSequentially(lines, forcePlay = false, onLineStart = null, onAllDone = null) {
  if (state.isMuted && !forcePlay) return;
  stopAllSpeech();
  const myToken = queueToken;
  for (let i = 0; i < lines.length; i++) {
    if (myToken !== queueToken) break;
    if (onLineStart) onLineStart(i);
    await speakSinglePromise(lines[i].id, lines[i].fullArabic, lines[i].fullLatin, myToken);
    if (myToken !== queueToken) break;
    await new Promise(r => setTimeout(r, 320));
  }
  if (myToken === queueToken && onAllDone) onAllDone();
}

// Loop khusus untuk Modal Warm-Up ("Dengar & Tiru")
async function startWarmupLoop(lines, onLineStart = null) {
  stopAllSpeech();
  state.warmupLoopActive = true;
  const myToken = queueToken;

  while (state.warmupLoopActive && myToken === queueToken) {
    for (let i = 0; i < lines.length; i++) {
      if (!state.warmupLoopActive || myToken !== queueToken) break;
      if (onLineStart) onLineStart(i);
      await speakSinglePromise(lines[i].id, lines[i].fullArabic, lines[i].fullLatin, myToken);
      if (!state.warmupLoopActive || myToken !== queueToken) break;
      // Jeda 1.1 detik agar siswa sempat menirukan
      await new Promise(r => setTimeout(r, 1100));
    }
    if (state.warmupLoopActive && myToken === queueToken) {
      await new Promise(r => setTimeout(r, 600));
    }
  }
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

/* =====================================================================
   STUDIO AUDIO GURU (REKAM, UNGGAH, EKSPOR & IMPOR PAKET JSON)
   ===================================================================== */
let mediaRecorder = null;
let recordingChunks = [];
let activeRecKey = null;
let studioItemMap = {};

function populateStudioFilter() {
  const sel = document.getElementById("studioFilter");
  if (!sel || typeof LEVELS === "undefined") return;
  const currentVal = sel.value || String(LEVELS[0].id);
  sel.innerHTML = LEVELS.map(lvl =>
    `<option value="${lvl.id}">Level ${lvl.id} — ${lvl.title}</option>`
  ).join("");
  sel.value = currentVal;
}

function getStudioItemsForSelectedLevel() {
  const sel = document.getElementById("studioFilter");
  const lvlId = Number(sel ? sel.value : LEVELS[0].id);
  const lvl = LEVELS.find(l => l.id === lvlId) || LEVELS[0];

  const items = [];
  const seen = new Set();

  lvl.lines.forEach(line => {
    if (!seen.has(line.id)) {
      seen.add(line.id);
      items.push({
        key: line.id,
        badge: line.label || "Kalimat Utuh",
        isFull: true,
        arabic: line.fullArabic,
        latin: line.fullLatin
      });
    }
  });

  lvl.lines.forEach(line => {
    line.words.forEach(w => {
      if (!seen.has(w.key)) {
        seen.add(w.key);
        items.push({
          key: w.key,
          badge: "Kata",
          isFull: false,
          arabic: w.arabic,
          latin: w.latin
        });
      }
    });
  });

  return items;
}

function playStudioItem(key) {
  const item = studioItemMap[key];
  if (!item) return;
  speakRecitation(item.key, item.arabic, item.latin, true);
}

function renderStudioList() {
  const list = document.getElementById("studioList");
  if (!list) return;
  list.innerHTML = "";
  const items = getStudioItemsForSelectedLevel();
  studioItemMap = {};

  items.forEach(item => {
    studioItemMap[item.key] = item;
    const hasCustom = Boolean(state.customAudio[item.key]);
    const isRec = activeRecKey === item.key;

    const row = document.createElement("div");
    row.className = "rounded-2xl p-3 border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5";
    row.innerHTML = `
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${item.isFull ? "bg-emerald-100 text-emerald-800" : "bg-sky-100 text-sky-800"}">${item.badge}</span>
          ${hasCustom ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">✓ Audio Guru</span>` : ""}
          <span class="text-[10px] font-mono text-slate-400">audio/${item.key}.mp3</span>
        </div>
        <div class="font-arabic text-xl font-bold text-slate-900 mt-1" dir="rtl">${item.arabic}</div>
        <div class="text-xs font-bold text-slate-500">${item.latin}</div>
      </div>

      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button onclick="toggleRecordAudio('${item.key}')" class="px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition ${isRec ? "bg-rose-600 text-white animate-pulse" : "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200"}">
          ${isRec ? "⏹️ Stop" : "🎙️ Rekam"}
        </button>
        <label class="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-extrabold cursor-pointer">
          📁 Unggah
          <input type="file" accept="audio/*" class="hidden" onchange="uploadCustomAudio(event, '${item.key}')" />
        </label>
        <button onclick="playStudioItem('${item.key}')" class="px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-extrabold">
          ▶️ Tes
        </button>
        ${hasCustom ? `
          <button onclick="deleteCustomAudio('${item.key}')" title="Reset ke default" class="px-2 py-1.5 rounded-xl bg-slate-200 hover:bg-rose-100 text-slate-600 hover:text-rose-700 text-xs font-extrabold">
            🗑️
          </button>
        ` : ""}
      </div>
    `;
    list.appendChild(row);
  });
}

async function toggleRecordAudio(key) {
  if (activeRecKey === key) {
    stopRecordingIfAny();
    return;
  }
  stopRecordingIfAny();

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("⚠️", "Browser tidak mendukung rekam mikrofon.");
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordingChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    activeRecKey = key;

    mediaRecorder.ondataavailable = (e) => {
      if (e.data.size > 0) recordingChunks.push(e.data);
    };

    mediaRecorder.onstop = () => {
      stream.getTracks().forEach(t => t.stop());
      const blob = new Blob(recordingChunks, { type: "audio/webm" });
      const reader = new FileReader();
      reader.onloadend = () => {
        state.customAudio[key] = reader.result;
        saveJSON(STORAGE_KEYS.AUDIO, state.customAudio);
        activeRecKey = null;
        renderStudioList();
        showToast("✅", "Rekaman suara berhasil disimpan!");
      };
      reader.readAsDataURL(blob);
    };

    mediaRecorder.start();
    renderStudioList();
    showToast("🎙️", "Sedang merekam... Klik Stop jika selesai.");
  } catch (err) {
    showToast("⚠️", "Izin mikrofon ditolak atau tidak tersedia.");
  }
}

function stopRecordingIfAny() {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    try { mediaRecorder.stop(); } catch (e) {}
  }
  activeRecKey = null;
}

function uploadCustomAudio(event, key) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (file.size > 1500000) {
    showToast("⚠️", "Ukuran file terlalu besar (maksimal 1.5 MB).");
    return;
  }
  const reader = new FileReader();
  reader.onloadend = () => {
    state.customAudio[key] = reader.result;
    saveJSON(STORAGE_KEYS.AUDIO, state.customAudio);
    renderStudioList();
    showToast("✅", "File audio berhasil diunggah!");
  };
  reader.readAsDataURL(file);
}

function deleteCustomAudio(key) {
  delete state.customAudio[key];
  saveJSON(STORAGE_KEYS.AUDIO, state.customAudio);
  renderStudioList();
  showToast("🗑️", "Audio dikembalikan ke suara otomatis.");
}

// Ekspor seluruh rekaman guru ke file audio-pack.json (bisa ditaruh di folder audio/ GitHub Pages!)
function exportAudioPack() {
  const keys = Object.keys(state.customAudio || {});
  if (keys.length === 0) {
    showToast("⚠️", "Belum ada rekaman/unggahan audio guru untuk diekspor.");
    return;
  }
  const blob = new Blob([JSON.stringify(state.customAudio)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "audio-pack.json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("⬇️", `Berhasil ekspor ${keys.length} audio! Taruh di folder audio/ GitHub Pages.`);
}

// Impor file audio-pack.json hasil rekaman guru
function importAudioPack(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!parsed || typeof parsed !== "object") throw new Error("Format tidak valid");
      let count = 0;
      Object.keys(parsed).forEach(k => {
        if (typeof parsed[k] === "string" && parsed[k].startsWith("data:audio")) {
          state.customAudio[k] = parsed[k];
          count++;
        }
      });
      saveJSON(STORAGE_KEYS.AUDIO, state.customAudio);
      renderStudioList();
      showToast("✅", `Berhasil mengimpor ${count} rekaman audio guru!`);
    } catch (e) {
      showToast("⚠️", "File JSON tidak valid atau rusak.");
    }
  };
  reader.readAsText(file);
}