(function () {
  'use strict';

  /* =========================================================
     حروفي الصغيرة — نكتب ونتعلّم ونمرح
     Static, offline-friendly, no accounts, no external assets.
     ========================================================= */

  /* ---------------- data ---------------- */

  var LETTERS = [
    { ch: 'أ', name: 'ألف',  word: 'أسد',    emoji: '🦁', sound: 'أَ' },
    { ch: 'ب', name: 'با',   word: 'بطة',    emoji: '🦆', sound: 'بَ' },
    { ch: 'ت', name: 'تا',   word: 'تفاح',   emoji: '🍎', sound: 'تَ' },
    { ch: 'ث', name: 'ثا',   word: 'ثعلب',   emoji: '🦊', sound: 'ثَ' },
    { ch: 'ج', name: 'جيم',  word: 'جمل',    emoji: '🐫', sound: 'جَ' },
    { ch: 'ح', name: 'حا',   word: 'حصان',   emoji: '🐴', sound: 'حَ' },
    { ch: 'خ', name: 'خا',   word: 'خروف',   emoji: '🐏', sound: 'خَ' },
    { ch: 'د', name: 'دال',  word: 'ديك',    emoji: '🐔', sound: 'دَ' },
    { ch: 'ذ', name: 'ذال',  word: 'ذئب',    emoji: '🐺', sound: 'ذَ' },
    { ch: 'ر', name: 'را',   word: 'روبوت',  emoji: '🤖', sound: 'رَ' },
    { ch: 'ز', name: 'زاي',  word: 'زرافة',  emoji: '🦒', sound: 'زَ' },
    { ch: 'س', name: 'سين',  word: 'سمكة',   emoji: '🐟', sound: 'سَ' },
    { ch: 'ش', name: 'شين',  word: 'شمس',    emoji: '☀️', sound: 'شَ' },
    { ch: 'ص', name: 'صاد',  word: 'صقر',    emoji: '🦅', sound: 'صَ' },
    { ch: 'ض', name: 'ضاد',  word: 'ضفدع',   emoji: '🐸', sound: 'ضَ' },
    { ch: 'ط', name: 'طا',   word: 'طائرة',  emoji: '✈️', sound: 'طَ' },
    { ch: 'ظ', name: 'ظا',   word: 'ظرف',    emoji: '✉️', sound: 'ظَ' },
    { ch: 'ع', name: 'عين',  word: 'عنب',    emoji: '🍇', sound: 'عَ' },
    { ch: 'غ', name: 'غين',  word: 'غزال',   emoji: '🦌', sound: 'غَ' },
    { ch: 'ف', name: 'فا',   word: 'فيل',    emoji: '🐘', sound: 'فَ' },
    { ch: 'ق', name: 'قاف',  word: 'قمر',    emoji: '🌙', sound: 'قَ' },
    { ch: 'ك', name: 'كاف',  word: 'كتاب',   emoji: '📖', sound: 'كَ' },
    { ch: 'ل', name: 'لام',  word: 'ليمون',  emoji: '🍋', sound: 'لَ' },
    { ch: 'م', name: 'ميم',  word: 'موز',    emoji: '🍌', sound: 'مَ' },
    { ch: 'ن', name: 'نون',  word: 'نحلة',   emoji: '🐝', sound: 'نَ' },
    { ch: 'ه', name: 'ها',   word: 'هدية',   emoji: '🎁', sound: 'هَ' },
    { ch: 'و', name: 'واو',  word: 'وردة',   emoji: '🌹', sound: 'وَ' },
    { ch: 'ي', name: 'يا',   word: 'يد',     emoji: '✋', sound: 'يَ' }
  ];

  var NUMBERS = [
    { ch: '٠', name: 'صفر',    n: 0 },
    { ch: '١', name: 'واحد',   n: 1 },
    { ch: '٢', name: 'اثنان',  n: 2 },
    { ch: '٣', name: 'ثلاثة',  n: 3 },
    { ch: '٤', name: 'أربعة',  n: 4 },
    { ch: '٥', name: 'خمسة',   n: 5 },
    { ch: '٦', name: 'ستة',    n: 6 },
    { ch: '٧', name: 'سبعة',   n: 7 },
    { ch: '٨', name: 'ثمانية', n: 8 },
    { ch: '٩', name: 'تسعة',   n: 9 },
    { ch: '١٠', name: 'عشرة',  n: 10 }
  ];

  function circlePts() {
    var pts = [], i, a;
    for (i = 0; i <= 40; i++) {
      a = -(i / 40) * Math.PI * 2;
      pts.push([0.5 + 0.33 * Math.sin(a), 0.5 - 0.33 * Math.cos(a)]);
    }
    return pts;
  }

  var SHAPES = [
    { id: 'hline', name: 'خط أفقي', hint: 'دوز من اليمين للشمال', w: 0.13,
      paths: [[[0.9, 0.5], [0.1, 0.5]]] },
    { id: 'vline', name: 'خط عمودي', hint: 'دوز من الفوق للتحت', w: 0.13,
      paths: [[[0.5, 0.12], [0.5, 0.88]]] },
    { id: 'circle', name: 'دائرة', hint: 'دور بالصبع على الدائرة', w: 0.13,
      paths: [circlePts()] },
    { id: 'curve', name: 'منحنى', hint: 'قوس بحال القارب', w: 0.13,
      paths: [[[0.12, 0.32], [0.22, 0.58], [0.5, 0.74], [0.78, 0.58], [0.88, 0.32]]] },
    { id: 'zigzag', name: 'زقزاق', hint: 'طلع وهبط بالصبع', w: 0.12,
      paths: [[[0.9, 0.28], [0.71, 0.72], [0.52, 0.28], [0.33, 0.72], [0.14, 0.28]]] },
    { id: 'square', name: 'مربع', hint: 'دور على أربع جهات', w: 0.12,
      paths: [[[0.84, 0.18], [0.16, 0.18], [0.16, 0.82], [0.84, 0.82], [0.84, 0.18]]] },
    { id: 'triangle', name: 'مثلث', hint: 'ثلاثة جهات', w: 0.12,
      paths: [[[0.5, 0.14], [0.13, 0.86], [0.87, 0.86], [0.5, 0.14]]] }
  ];

  var STICKERS = ['🌟', '🦁', '🐝', '🌈', '🍭', '🎈', '🚀', '🐬', '🦋', '🍀', '🏆', '🎨', '🦄', '🍩', '⚽'];

  /* ---------------- storage ---------------- */

  var KEY = 'horoufi.v1';

  function blankState() {
    return { sound: true, letters: {}, numbers: {}, shapes: {},
             games: { pick: 0, order: 0 }, stickers: [] };
  }

  var state = blankState();

  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return;
      if (typeof p.sound === 'boolean') state.sound = p.sound;
      if (p.letters && typeof p.letters === 'object') state.letters = p.letters;
      if (p.numbers && typeof p.numbers === 'object') state.numbers = p.numbers;
      if (p.shapes && typeof p.shapes === 'object') state.shapes = p.shapes;
      if (p.games && typeof p.games === 'object') {
        state.games.pick = p.games.pick | 0;
        state.games.order = p.games.order | 0;
      }
      if (Array.isArray(p.stickers)) state.stickers = p.stickers;
    } catch (e) { /* private mode: keep in-memory */ }
  }

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function rec(bag, id) {
    var r = bag[id];
    if (!r || typeof r !== 'object') {
      r = bag[id] = { stars: 0, watch: false, trace: false, write: false };
    }
    return r;
  }

  function starsOf(bag, id) {
    var r = bag[id];
    return r && r.stars ? r.stars : 0;
  }

  function countDone(bag, list, key) {
    var n = 0, i;
    for (i = 0; i < list.length; i++) if (starsOf(bag, list[i][key]) > 0) n++;
    return n;
  }

  function totalStars() {
    var t = 0, k;
    for (k in state.letters) t += state.letters[k].stars || 0;
    for (k in state.numbers) t += state.numbers[k].stars || 0;
    for (k in state.shapes) t += state.shapes[k].stars || 0;
    return t;
  }

  /* ---------------- dom helpers ---------------- */

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------------- voice: recorded clips first, device TTS as fallback ---------------- */

  var voices = [];
  var hintedNoVoice = false;

  var CLIP_DIR = 'audio/';
  var clipCache = {};      // id -> <audio> element (created lazily, preload=auto)
  var clipMissing = {};    // id -> true once the file 404s or cannot play
  var currentClip = null;
  var clipLog = [];        // ids played, newest last (debug / verification)
  var clipStats = { played: 0, failed: 0, fallbacks: 0, ended: 0 };

  function loadVoices() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; }
    catch (e) { voices = []; }
  }
  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function arabicVoice() {
    var i;
    for (i = 0; i < voices.length; i++) {
      if (/^ar(\b|-|_)/i.test(voices[i].lang || '')) return voices[i];
    }
    return null;
  }

  function canSpeak() {
    return !!(window.speechSynthesis && window.SpeechSynthesisUtterance);
  }

  /* clip ids: l01..l28 + -name / -sound / -word, n00..n10, p-* for praise and prompts */
  function letterClip(idx, part) {
    return 'l' + (idx + 1 < 10 ? '0' : '') + (idx + 1) + '-' + part;
  }

  function numberClip(n) { return 'n' + (n < 10 ? '0' : '') + n; }

  function wordClip(word) {
    for (var i = 0; i < LETTERS.length; i++) if (LETTERS[i].word === word) return letterClip(i, 'word');
    return null;
  }

  function nameClip(name) {
    for (var i = 0; i < LETTERS.length; i++) if (LETTERS[i].name === name) return letterClip(i, 'name');
    return null;
  }

  function clipEl(id) {
    var a = clipCache[id];
    if (a) return a;
    a = new Audio(CLIP_DIR + id + '.mp3');
    a.preload = 'auto';
    clipCache[id] = a;
    return a;
  }

  function preloadClips(ids) {
    for (var i = 0; i < ids.length; i++) if (ids[i]) clipEl(ids[i]);
  }

  function preloadLessonClips(mode, idx) {
    var ids = [];
    function around(list, pick) {
      [idx - 1, idx, idx + 1].forEach(function (k) {
        if (k < 0 || k >= list.length) return;
        ids = ids.concat(pick(list[k], k));
      });
    }
    if (mode === 'letters') {
      around(LETTERS, function (L, k) {
        return [letterClip(k, 'name'), letterClip(k, 'sound'), letterClip(k, 'word')];
      });
    } else if (mode === 'numbers') {
      around(NUMBERS, function (N) { return [numberClip(N.n)]; });
    }
    preloadClips(ids);
  }

  function stopClip() {
    if (!currentClip) return;
    try { currentClip.pause(); } catch (e) {}
    try { currentClip.currentTime = 0; } catch (e) {}
    currentClip = null;
  }

  function stopSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
  }

  /* device speech synthesis: fallback only, used when a clip is missing */
  function speak(text, opts) {
    if (!state.sound || !text) return false;
    if (!canSpeak()) { noVoiceHint(); return false; }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'ar-SA';
      var v = arabicVoice();
      if (v) u.voice = v;
      u.rate = (opts && opts.rate) || 0.82;
      u.pitch = (opts && opts.pitch) || 1.1;
      u.volume = 1;
      if (!v) noVoiceHint();
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  /* play one recorded clip; if it is missing or will not play, speak the text instead */
  function say(clipId, text, opts, onDone) {
    if (!state.sound) { if (onDone) onDone(); return false; }
    stopSpeech();
    if (!clipId || clipMissing[clipId]) {
      if (text) { speak(text, opts); clipStats.fallbacks++; }
      if (onDone) onDone();
      return false;
    }
    var a = clipEl(clipId);
    stopClip();
    currentClip = a;
    clipStats.played++;
    clipLog.push(clipId);
    if (clipLog.length > 60) clipLog.shift();

    var done = false;
    function finish() { if (done) return; done = true; clipStats.ended++; if (onDone) onDone(); }
    function fail() {
      if (done) return;
      clipMissing[clipId] = true;
      clipStats.failed++;
      if (currentClip === a) currentClip = null;
      if (text) { speak(text, opts); clipStats.fallbacks++; }
      finish();
    }
    a.onended = finish;
    a.onerror = fail;
    try { a.currentTime = 0; } catch (e) {}
    try {
      var p = a.play();
      if (p && p.catch) p.catch(fail);
    } catch (e) { fail(); }
    return true;
  }

  /* play clips in order: list items are { id, text } (text is the fallback wording) */
  function saySeq(list) {
    if (!state.sound || !list || !list.length) return;
    stopSpeech();
    stopClip();
    var i = 0;
    function next() {
      if (i >= list.length || !state.sound) return;
      var it = list[i++];
      if (typeof it === 'string') it = { id: null, text: it };
      say(it.id, it.text, null, next);
    }
    next();
  }

  function noVoiceHint() {
    if (hintedNoVoice) return;
    hintedNoVoice = true;
    toast('ما لقيناش صوت عربي فهاد الجهاز. كتبنا لك الكلمة فوق.');
  }

  var audioCtx = null;
  function ac() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      try { audioCtx = new Ctx(); } catch (e) { audioCtx = null; }
    }
    if (audioCtx && audioCtx.state === 'suspended') { try { audioCtx.resume(); } catch (e) {} }
    return audioCtx;
  }

  function tone(freq, dur, delay, type, gain) {
    if (!state.sound) return;
    var c = ac();
    if (!c) return;
    var t0 = c.currentTime + (delay || 0);
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.18, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function chime() {
    tone(523.25, 0.18, 0, 'sine', 0.2);
    tone(659.25, 0.18, 0.12, 'sine', 0.18);
    tone(783.99, 0.26, 0.24, 'sine', 0.16);
  }
  function pop() { tone(700, 0.09, 0, 'triangle', 0.14); }
  function soft() { tone(330, 0.16, 0, 'sine', 0.1); }

  /* ---------------- glyph / shape masks ---------------- */

  var FONT = '"Noto Naskh Arabic","Amiri","Traditional Arabic","Noto Sans Arabic","Droid Arabic Naskh","Segoe UI",serif';
  var MASK_DENSITY = 380;
  var FIT = 0.78;

  function maskDims(cssW, cssH) {
    var s = MASK_DENSITY / Math.min(cssW, cssH);
    return { MW: Math.max(120, Math.round(cssW * s)), MH: Math.max(120, Math.round(cssH * s)) };
  }

  // Measure the glyph on a canvas with plenty of headroom, so tall letters
  // (أ and its hamza) and deep descenders (ج) are never clipped while measuring.
  function measureGlyph(ch, S, basePx) {
    var c = document.createElement('canvas');
    c.width = S; c.height = S;
    var g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#000';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.direction = 'rtl';
    g.font = '700 ' + basePx + 'px ' + FONT;
    g.fillText(ch, S / 2, S / 2);

    var d = g.getImageData(0, 0, S, S).data;
    var minX = S, minY = S, maxX = -1, maxY = -1, x, y, row;
    for (y = 0; y < S; y++) {
      row = y * S;
      for (x = 0; x < S; x++) {
        if (d[(row + x) * 4 + 3] > 40) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return null;
    return { minX: minX, minY: minY, maxX: maxX, maxY: maxY };
  }

  function glyphFit(ch, MW, MH) {
    var S = 1400, basePx = 620;
    var b = measureGlyph(ch, S, basePx);
    if (!b) return null;
    var bw = b.maxX - b.minX + 1, bh = b.maxY - b.minY + 1;
    var k = Math.min((MW * FIT) / bw, (MH * FIT) / bh);
    return {
      fontPx: basePx * k,
      ax: MW / 2 - k * ((b.minX + b.maxX + 1) / 2 - S / 2),
      ay: MH / 2 - k * ((b.minY + b.maxY + 1) / 2 - S / 2)
    };
  }

  function glyphBox(ch, fit, MW, MH) {
    var c = document.createElement('canvas');
    c.width = MW; c.height = MH;
    var g = c.getContext('2d', { willReadFrequently: true });
    paintGlyph(g, ch, fit);
    var d = g.getImageData(0, 0, MW, MH).data;
    var minX = MW, minY = MH, maxX = -1, maxY = -1, x, y, row;
    for (y = 0; y < MH; y++) {
      row = y * MW;
      for (x = 0; x < MW; x++) {
        if (d[(row + x) * 4 + 3] > 40) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return null;
    return [minX, minY, maxX, maxY];
  }

  // Paint the letter, measure what really landed, then correct size and position.
  // Whatever the device font does with the glyph, the whole letter ends up inside
  // the card and centred.
  function fitGlyph(ch, MW, MH) {
    var fit = glyphFit(ch, MW, MH);
    if (!fit) return null;
    for (var i = 0; i < 4; i++) {
      var box = glyphBox(ch, fit, MW, MH);
      if (!box) return null;
      var bw = box[2] - box[0] + 1, bh = box[3] - box[1] + 1;
      var sc = Math.min((MW * FIT) / bw, (MH * FIT) / bh);
      var cx = (box[0] + box[2] + 1) / 2, cy = (box[1] + box[3] + 1) / 2;
      if (Math.abs(sc - 1) < 0.003 && Math.abs(cx - MW / 2) < 0.8 && Math.abs(cy - MH / 2) < 0.8) break;
      fit = {
        fontPx: fit.fontPx * sc,
        ax: MW / 2 - (cx - fit.ax) * sc,
        ay: MH / 2 - (cy - fit.ay) * sc
      };
    }
    return fit;
  }

  function paintGlyph(g, ch, fit, color) {
    g.fillStyle = color || '#000';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.direction = 'rtl';
    g.font = '700 ' + fit.fontPx + 'px ' + FONT;
    g.fillText(ch, fit.ax, fit.ay);
  }

  function paintShape(g, shape, MW, MH, color) {
    g.strokeStyle = color || '#000';
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.lineWidth = shape.w * Math.min(MW, MH);
    shape.paths.forEach(function (path) {
      g.beginPath();
      path.forEach(function (p, i) {
        if (i) g.lineTo(p[0] * MW, p[1] * MH);
        else g.moveTo(p[0] * MW, p[1] * MH);
      });
      g.stroke();
    });
  }

  function dilate(src, r, MW, MH) {
    var tmp = new Uint8Array(MW * MH), out = new Uint8Array(MW * MH);
    var x, y, d, hit;
    for (y = 0; y < MH; y++) {
      var row = y * MW;
      for (x = 0; x < MW; x++) {
        hit = 0;
        for (d = -r; d <= r; d++) {
          var xx = x + d;
          if (xx >= 0 && xx < MW && src[row + xx]) { hit = 1; break; }
        }
        tmp[row + x] = hit;
      }
    }
    for (y = 0; y < MH; y++) {
      for (x = 0; x < MW; x++) {
        hit = 0;
        for (d = -r; d <= r; d++) {
          var yy = y + d;
          if (yy >= 0 && yy < MH && tmp[yy * MW + x]) { hit = 1; break; }
        }
        out[y * MW + x] = hit;
      }
    }
    return out;
  }

  function erode(src, r, MW, MH) {
    var tmp = new Uint8Array(MW * MH), out = new Uint8Array(MW * MH);
    var x, y, d, miss;
    for (y = 0; y < MH; y++) {
      var row = y * MW;
      for (x = 0; x < MW; x++) {
        miss = 0;
        for (d = -r; d <= r; d++) {
          var xx = x + d;
          if (xx < 0 || xx >= MW || !src[row + xx]) { miss = 1; break; }
        }
        tmp[row + x] = miss ? 0 : 1;
      }
    }
    for (y = 0; y < MH; y++) {
      for (x = 0; x < MW; x++) {
        miss = 0;
        for (d = -r; d <= r; d++) {
          var yy = y + d;
          if (yy < 0 || yy >= MH || !tmp[yy * MW + x]) { miss = 1; break; }
        }
        out[y * MW + x] = miss ? 0 : 1;
      }
    }
    return out;
  }

  function buildMask(paintFn, MW, MH) {
    var c = document.createElement('canvas');
    c.width = MW; c.height = MH;
    var g = c.getContext('2d', { willReadFrequently: true });
    paintFn(g);
    var d = g.getImageData(0, 0, MW, MH).data;
    var bits = new Uint8Array(MW * MH);
    var n = 0, i;
    for (i = 0; i < MW * MH; i++) {
      if (d[i * 4 + 3] > 90) { bits[i] = 1; n++; }
    }
    var ok = n > MW * MH * 0.004;
    var minSide = Math.min(MW, MH);
    var coreRaw = erode(bits, Math.max(3, Math.round(0.013 * minSide)), MW, MH);
    var cc = 0;
    for (i = 0; i < coreRaw.length; i++) if (coreRaw[i]) cc++;
    var core = cc > MW * MH * 0.004 ? coreRaw : bits;
    return {
      MW: MW, MH: MH, bits: bits, core: core, ok: ok,
      near: dilate(bits, Math.max(6, Math.round(0.062 * minSide)), MW, MH),
      covR: Math.max(6, Math.round(0.058 * minSide))
    };
  }

  /* ---------------- targets, masks, paths ---------------- */

  var maskCache = {};

  function makeGlyphTarget(ch, name, word, emoji, sound, id) {
    return { kind: 'glyph', key: 'g:' + ch, id: id || ch, ch: ch,
             name: name, word: word, emoji: emoji, sound: sound };
  }

  function makeShapeTarget(shape) {
    return { kind: 'shape', key: 's:' + shape.id, id: shape.id, shape: shape,
             name: shape.name, word: '', emoji: '', sound: shape.hint };
  }

  function maskFor(target, MW, MH) {
    var key = target.key + ':' + MW + 'x' + MH;
    if (maskCache[key]) return maskCache[key];
    var m;
    if (target.kind !== 'shape') {
      var fit = fitGlyph(target.ch, MW, MH);
      if (!fit) {
        m = { MW: MW, MH: MH, ok: false, fit: null,
              bits: new Uint8Array(MW * MH), core: new Uint8Array(MW * MH),
              near: new Uint8Array(MW * MH), covR: 5 };
      } else {
        m = buildMask(function (g) { paintGlyph(g, target.ch, fit); }, MW, MH);
        m.fit = fit;
      }
    } else {
      m = buildMask(function (g) { paintShape(g, target.shape, MW, MH); }, MW, MH);
    }
    maskCache[key] = m;
    return m;
  }

  function minYof(px, MW) {
    var best = 1e9;
    for (var i = 0; i < px.length; i++) {
      var y = Math.floor(px[i] / MW);
      if (y < best) best = y;
    }
    return best;
  }
  function maxXof(px, MW) {
    var best = -1;
    for (var i = 0; i < px.length; i++) {
      var x = px[i] % MW;
      if (x > best) best = x;
    }
    return best;
  }

  // Zhang-Suen thinning: turns a thick glyph mask into a 1px centre line so the
  // "watch" animation follows the stroke instead of zig-zagging inside it.
  function thinMask(bits, MW, MH) {
    var img = new Uint8Array(bits);
    var changed = true, iter = 0, x, y, i, k;
    while (changed && iter < 26) {
      changed = false;
      for (var step = 0; step < 2; step++) {
        var kill = [];
        for (y = 1; y < MH - 1; y++) {
          for (x = 1; x < MW - 1; x++) {
            i = y * MW + x;
            if (!img[i]) continue;
            var p2 = img[i - MW], p3 = img[i - MW + 1], p4 = img[i + 1],
                p5 = img[i + MW + 1], p6 = img[i + MW], p7 = img[i + MW - 1],
                p8 = img[i - 1], p9 = img[i - MW - 1];
            var B = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
            if (B < 2 || B > 6) continue;
            var A = 0;
            var seq = [p2, p3, p4, p5, p6, p7, p8, p9, p2];
            for (k = 0; k < 8; k++) if (seq[k] === 0 && seq[k + 1] === 1) A++;
            if (A !== 1) continue;
            if (step === 0) {
              if (p2 * p4 * p6 !== 0) continue;
              if (p4 * p6 * p8 !== 0) continue;
            } else {
              if (p2 * p4 * p8 !== 0) continue;
              if (p2 * p6 * p8 !== 0) continue;
            }
            kill.push(i);
          }
        }
        if (kill.length) {
          changed = true;
          for (k = 0; k < kill.length; k++) img[kill[k]] = 0;
        }
      }
      iter++;
    }
    return img;
  }

  function componentsOf(bits, MW, MH, minSize) {
    var seen = new Uint8Array(MW * MH), comps = [], stack = [];
    var i, p, x, y, dx, dy, nx, ny, q;
    for (i = 0; i < bits.length; i++) {
      if (!bits[i] || seen[i]) continue;
      var px = [];
      stack.length = 0;
      stack.push(i);
      seen[i] = 1;
      while (stack.length) {
        p = stack.pop();
        px.push(p);
        x = p % MW;
        y = (p - x) / MW;
        for (dy = -1; dy <= 1; dy++) {
          for (dx = -1; dx <= 1; dx++) {
            nx = x + dx; ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= MW || ny >= MH) continue;
            q = ny * MW + nx;
            if (bits[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
          }
        }
      }
      if (px.length >= minSize) comps.push(px);
    }
    return comps;
  }

  function orderPoints(px, MW) {
    var n = px.length;
    var step = Math.max(1, Math.floor(n / 400));
    var pts = [], i;
    for (i = 0; i < n; i += step) {
      var p = px[i];
      var x = p % MW, y = (p - x) / MW;
      pts.push([x, y]);
    }
    if (pts.length < 2) return pts;

    // start at the topmost point, rightmost on ties (Arabic writes right to left)
    var start = 0, bestY = 1e9, bestX = -1;
    for (i = 0; i < pts.length; i++) {
      if (pts[i][1] < bestY || (pts[i][1] === bestY && pts[i][0] > bestX)) {
        bestY = pts[i][1]; bestX = pts[i][0]; start = i;
      }
    }

    var used = new Uint8Array(pts.length);
    var out = [pts[start]];
    used[start] = 1;
    var cur = pts[start];
    for (var k = 1; k < pts.length; k++) {
      var bi = -1, bd = Infinity;
      for (i = 0; i < pts.length; i++) {
        if (used[i]) continue;
        var ddx = pts[i][0] - cur[0], ddy = pts[i][1] - cur[1];
        var d = ddx * ddx + ddy * ddy;
        if (d < bd) { bd = d; bi = i; }
      }
      if (bi < 0) break;
      used[bi] = 1;
      out.push(pts[bi]);
      cur = pts[bi];
    }

    // thin the result so drawing stays cheap
    var keep = Math.max(8, Math.min(70, Math.round(out.length / 3)));
    if (out.length > keep) {
      var thin = [];
      var stride = out.length / keep;
      for (i = 0; i < keep; i++) thin.push(out[Math.floor(i * stride)]);
      thin.push(out[out.length - 1]);
      out = thin;
    }
    return out;
  }

  function splitStrokes(pts) {
    if (pts.length < 2) return [];
    var segs = [], i;
    for (i = 1; i < pts.length; i++) {
      segs.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    var sorted = segs.slice().sort(function (a, b) { return a - b; });
    var med = sorted[Math.floor(sorted.length / 2)] || 1;
    var cap = Math.max(med * 5, 4);
    var out = [[pts[0]]];
    for (i = 1; i < pts.length; i++) {
      if (segs[i - 1] > cap) out.push([pts[i]]);
      else out[out.length - 1].push(pts[i]);
    }
    return out.filter(function (st) { return st.length >= 2; });
  }

  function pathsFor(target, m) {
    if (target.kind === 'shape') return target.shape.paths;
    if (!m.ok) return [];
    var minSize = Math.max(10, Math.round(m.MW * m.MH * 0.00035));
    var comps = componentsOf(m.core, m.MW, m.MH, minSize);
    if (!comps.length) return [];
    var skel = thinMask(m.bits, m.MW, m.MH);
    var skelComps = componentsOf(skel, m.MW, m.MH, 8);
    if (skelComps.length) comps = skelComps;
    // write the letter body first, then its dots and hamza: biggest part leads,
    // then top to bottom, right to left (Arabic writes right to left)
    comps.sort(function (a, b) {
      if (a.length !== b.length) return b.length - a.length;
      var d = minYof(a, m.MW) - minYof(b, m.MW);
      if (d) return d;
      return maxXof(b, m.MW) - maxXof(a, m.MW);
    });
    var out = [];
    comps.forEach(function (px) {
      var line = orderPoints(px, m.MW);
      splitStrokes(line).forEach(function (st) {
        out.push(st.map(function (p) { return [p[0] / m.MW, p[1] / m.MH]; }));
      });
    });
    return out;
  }

  /* ---------------- the tracing pad ---------------- */

  var T = {
    canvas: null, ctx: null, dpr: 1, cssW: 0, cssH: 0, MW: 0, MH: 0,
    target: null, stage: 'watch', strokes: [], drawing: false,
    result: null, anim: null, watchP: 0, raf: 0, paths: null, mask: null, layer: null
  };

  function padInit() {
    T.canvas = $('pad');
    T.ctx = T.canvas.getContext('2d');
    T.canvas.addEventListener('pointerdown', onDown, { passive: false });
    T.canvas.addEventListener('pointermove', onMove, { passive: false });
    T.canvas.addEventListener('pointerup', onUp, { passive: false });
    T.canvas.addEventListener('pointercancel', onUp, { passive: false });
    T.canvas.addEventListener('pointerleave', function (ev) {
      if (T.drawing && ev.buttons === 0) onUp(ev);
    }, { passive: false });
  }

  function sizePad() {
    if (!T.canvas) return;
    var wrap = $('padWrap');
    var rect = wrap.getBoundingClientRect();
    if (rect.width < 60 || rect.height < 60) return;
    var w = Math.min(rect.width - 2, (rect.height - 2) / 1.14);
    w = Math.max(170, Math.floor(w));
    var h = Math.floor(w * 1.14);
    T.cssW = w; T.cssH = h;
    T.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    T.canvas.style.width = w + 'px';
    T.canvas.style.height = h + 'px';
    T.canvas.width = Math.round(w * T.dpr);
    T.canvas.height = Math.round(h * T.dpr);
    var d = maskDims(w, h);
    T.MW = d.MW; T.MH = d.MH;
    T.mask = null; T.paths = null; T.layer = null;
    if (T.target) {
      T.mask = maskFor(T.target, T.MW, T.MH);
      T.paths = pathsFor(T.target, T.mask);
    }
    redraw();
  }

  function setTarget(target, stage) {
    T.target = target;
    T.stage = stage || 'watch';
    T.strokes = [];
    T.result = null;
    T.mask = null;
    T.paths = null;
    T.layer = null;
    stopWatch();
    sizePad();
    if (T.mask) T.paths = pathsFor(target, T.mask);
    redraw();
    if (T.stage === 'watch') startWatch();
  }

  function setStage(stage) {
    T.stage = stage;
    T.strokes = [];
    T.result = null;
    stopWatch();
    $('btnReplay').hidden = true;
    redraw();
    if (stage === 'watch') startWatch();
    var hint = $('padHint');
    if (stage === 'watch') hint.textContent = 'شوف كيفاش كتكتب';
    else if (stage === 'trace') hint.textContent = 'تبع النقط بالصبع';
    else hint.textContent = 'كتب بوحدك';
  }

  function localPoint(ev) {
    var r = T.canvas.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }

  function onDown(ev) {
    if (T.stage === 'watch') return;
    ev.preventDefault();
    if (T.drawing) return;
    T.drawing = true;
    try { T.canvas.setPointerCapture(ev.pointerId); } catch (e) {}
    T.strokes.push([localPoint(ev)]);
    T.result = null;
    paintStars(0);
    setMsg('');
    redraw();
  }

  function onMove(ev) {
    if (!T.drawing) return;
    ev.preventDefault();
    var pts = T.strokes[T.strokes.length - 1];
    if (!pts) return;
    var p = localPoint(ev);
    var last = pts[pts.length - 1];
    if (Math.abs(p.x - last.x) + Math.abs(p.y - last.y) < 1.2) return;
    pts.push(p);
    redraw();
  }

  function onUp(ev) {
    if (!T.drawing) return;
    T.drawing = false;
    if (ev && ev.preventDefault) ev.preventDefault();
    var count = 0, i;
    for (i = 0; i < T.strokes.length; i++) count += T.strokes[i].length;
    if (count >= 8) evaluate();
  }

  function redraw() {
    if (!T.ctx) return;
    var W = T.canvas.width, H = T.canvas.height;
    var ctx = T.ctx;
    ctx.clearRect(0, 0, W, H);

    if (!T.target) return;
    if (!T.mask) { T.mask = maskFor(T.target, T.MW, T.MH); }

    if (T.stage === 'watch') {
      // the whole letter stays visible, the animation writes over it
      drawGuide(1, false);
      drawWatch(T.watchP);
      return;
    }

    drawGuide(T.stage === 'trace' ? 1 : 0.34, T.stage === 'trace');
    drawInk();
  }

  function drawGuide(strength, dashed) {
    var ctx = T.ctx;
    var W = T.canvas.width, H = T.canvas.height;
    var k = W / T.MW;
    var t = T.target;
    if (!t) return;

    ctx.save();
    ctx.scale(k, k);
    if (t.kind !== 'shape') {
      var fit = T.mask && T.mask.fit;
      if (!fit) { ctx.restore(); return; }
      paintGlyph(ctx, t.ch, fit, 'rgba(124,92,255,' + (0.17 * strength).toFixed(3) + ')');
      if (dashed) {
        ctx.strokeStyle = 'rgba(124,92,255,' + (0.55 * strength).toFixed(3) + ')';
        ctx.lineWidth = Math.max(0.8, (2.2 * T.dpr) / k);
        ctx.setLineDash([(6 * T.dpr) / k, (7 * T.dpr) / k]);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.direction = 'rtl';
        ctx.font = '700 ' + fit.fontPx + 'px ' + FONT;
        ctx.strokeText(t.ch, fit.ax, fit.ay);
        ctx.setLineDash([]);
      }
    } else {
      var sh = t.shape;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = sh.w * Math.min(T.MW, T.MH) * (dashed ? 0.62 : 1);
      ctx.strokeStyle = 'rgba(124,92,255,' + (dashed ? 0.45 * strength : 0.12 * strength).toFixed(3) + ')';
      if (dashed) ctx.setLineDash([(8 * T.dpr) / k, (9 * T.dpr) / k]);
      sh.paths.forEach(function (path) {
        ctx.beginPath();
        path.forEach(function (p, i) {
          if (i) ctx.lineTo(p[0] * T.MW, p[1] * T.MH);
          else ctx.moveTo(p[0] * T.MW, p[1] * T.MH);
        });
        ctx.stroke();
      });
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawInk() {
    var ctx = T.ctx;
    var W = T.canvas.width, H = T.canvas.height;
    var passed = T.result && T.result.pass;
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(6, 0.045 * Math.min(W, H));
    ctx.strokeStyle = passed ? 'rgba(37,194,129,.92)' : 'rgba(255,159,67,.95)';
    for (var i = 0; i < T.strokes.length; i++) {
      var pts = T.strokes[i];
      if (!pts.length) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * T.dpr, pts[0].y * T.dpr);
      if (pts.length === 1) ctx.lineTo(pts[0].x * T.dpr + 0.1, pts[0].y * T.dpr + 0.1);
      for (var j = 1; j < pts.length; j++) ctx.lineTo(pts[j].x * T.dpr, pts[j].y * T.dpr);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------------- watch animation ---------------- */

  function polyLen(poly) {
    var L = 0;
    for (var i = 1; i < poly.length; i++) {
      L += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]);
    }
    return L;
  }

  function startWatch() {
    stopWatch();
    if (!T.paths || !T.paths.length) return;
    var total = 0, i;
    var lens = T.paths.map(function (p) { var l = polyLen(p); total += l; return l; });
    if (total < 0.05) return;
    var dur = Math.min(3400, Math.max(1400, total * 2400));
    T.anim = { lens: lens, total: total, t0: performance.now(), dur: dur, loops: 0 };
    T.watchP = 0;
    $('btnReplay').hidden = true;
    T.raf = requestAnimationFrame(watchFrame);
  }

  function stopWatch() {
    if (T.raf) cancelAnimationFrame(T.raf);
    T.raf = 0;
    T.anim = null;
  }

  function watchFrame(now) {
    var a = T.anim;
    if (!a) return;
    var el = now - a.t0;
    var p = Math.min(1, el / a.dur);
    T.watchP = p;
    redraw();
    if (el >= a.dur + 650) {
      T.anim = null;
      T.watchP = 1;
      redraw();
      $('btnReplay').hidden = false;
      return;
    }
    T.raf = requestAnimationFrame(watchFrame);
  }

  function strokePaths(ctx, partial, width, style) {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    for (var i = 0; i < partial.length; i++) {
      var pts = partial[i];
      if (pts.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var j = 1; j < pts.length; j++) ctx.lineTo(pts[j][0], pts[j][1]);
      ctx.stroke();
    }
  }

  function watchGlyphLayer() {
    var W = T.canvas.width, H = T.canvas.height;
    var key = T.target.key + '|' + W + 'x' + H + '|' + T.mask.fit.fontPx.toFixed(2);
    if (T.layer && T.layer.key === key) return T.layer;
    var glyph = document.createElement('canvas');
    glyph.width = W; glyph.height = H;
    var g = glyph.getContext('2d');
    var k = W / T.MW;
    g.save();
    g.scale(k, k);
    paintGlyph(g, T.target.ch, T.mask.fit, '#7c5cff');
    g.restore();
    var frame = document.createElement('canvas');
    frame.width = W; frame.height = H;
    T.layer = { key: key, glyph: glyph, frame: frame };
    return T.layer;
  }

  function drawWatch(p) {
    if (!T.paths || !T.paths.length) return;
    var a = T.anim;
    var lens = a ? a.lens : T.paths.map(polyLen);
    var total = a ? a.total : lens.reduce(function (x, y) { return x + y; }, 0);
    if (total <= 0) return;

    var W = T.canvas.width, H = T.canvas.height;
    var ctx = T.ctx;
    var prog = Math.max(0, Math.min(1, p));
    var budget = total * prog;
    var partial = [], head = null, i, j;

    // the part of the stroke path written so far, in device pixels
    for (i = 0; i < T.paths.length; i++) {
      var poly = T.paths[i];
      var pl = lens[i];
      if (budget <= 0) break;
      var part = Math.min(pl, budget);
      budget -= part;
      var ratio = pl > 0 ? part / pl : 1;
      var run = 0;
      var pts = [[poly[0][0] * W, poly[0][1] * H]];
      for (j = 1; j < poly.length; j++) {
        var segLen = Math.hypot(poly[j][0] - poly[j - 1][0], poly[j][1] - poly[j - 1][1]);
        if (run + segLen >= pl * ratio) {
          var need = pl * ratio - run;
          var f = segLen > 0 ? need / segLen : 0;
          var px = (poly[j - 1][0] + (poly[j][0] - poly[j - 1][0]) * f) * W;
          var py = (poly[j - 1][1] + (poly[j][1] - poly[j - 1][1]) * f) * H;
          pts.push([px, py]);
          head = { x: px, y: py };
          break;
        }
        pts.push([poly[j][0] * W, poly[j][1] * H]);
        run += segLen;
        head = { x: poly[j][0] * W, y: poly[j][1] * H };
      }
      if (pts.length > 1) partial.push(pts);
    }

    var thin = Math.min(W, H);

    if (T.target.kind === 'shape') {
      ctx.save();
      strokePaths(ctx, partial, Math.max(7, 0.05 * thin), 'rgba(124,92,255,.9)');
      var marks = [0.3, 0.62, 0.9];
      for (var m = 0; m < marks.length; m++) {
        var pt = pointAt(lens, total, marks[m] * Math.max(0.0001, prog));
        if (!pt) continue;
        arrowHead(ctx, pt.x * W, pt.y * H, pt.dx, pt.dy, Math.max(10, 0.05 * thin));
      }
      ctx.restore();
    } else if (T.mask && T.mask.fit) {
      // write the letter itself in stroke order instead of drawing a bare centre line
      var L = watchGlyphLayer();
      if (prog >= 0.999) {
        ctx.drawImage(L.glyph, 0, 0);
      } else {
        var fr = L.frame.getContext('2d');
        fr.setTransform(1, 0, 0, 1, 0, 0);
        fr.globalCompositeOperation = 'source-over';
        fr.clearRect(0, 0, W, H);
        fr.drawImage(L.glyph, 0, 0);
        fr.globalCompositeOperation = 'destination-in';
        strokePaths(fr, partial, Math.max(0.20 * thin, 48), '#000');
        fr.globalCompositeOperation = 'source-over';
        ctx.drawImage(L.frame, 0, 0);
      }
    }

    if (head) {
      var r = Math.max(9, 0.038 * thin);
      ctx.beginPath();
      ctx.arc(head.x, head.y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#ff6b9d';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#fff';
      ctx.stroke();
    }
  }

  function pointAt(lens, total, f) {
    var target = total * Math.max(0, Math.min(1, f));
    var run = 0, i, j;
    for (i = 0; i < T.paths.length; i++) {
      var poly = T.paths[i];
      var pl = lens[i];
      if (run + pl < target) { run += pl; continue; }
      var want = target - run;
      var acc = 0;
      for (j = 1; j < poly.length; j++) {
        var seg = Math.hypot(poly[j][0] - poly[j - 1][0], poly[j][1] - poly[j - 1][1]);
        if (acc + seg >= want) {
          var ff = seg > 0 ? (want - acc) / seg : 0;
          return {
            x: poly[j - 1][0] + (poly[j][0] - poly[j - 1][0]) * ff,
            y: poly[j - 1][1] + (poly[j][1] - poly[j - 1][1]) * ff,
            dx: poly[j][0] - poly[j - 1][0],
            dy: poly[j][1] - poly[j - 1][1]
          };
        }
        acc += seg;
      }
      return { x: poly[poly.length - 1][0], y: poly[poly.length - 1][1], dx: 1, dy: 0 };
    }
    return null;
  }

  function arrowHead(ctx, x, y, dx, dy, size) {
    var a = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(size * 0.7, 0);
    ctx.lineTo(-size * 0.5, size * 0.5);
    ctx.lineTo(-size * 0.5, -size * 0.5);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,.95)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(124,92,255,.9)';
    ctx.stroke();
    ctx.restore();
  }

  /* ---------------- scoring ---------------- */

  function mark(arr, x, y) {
    if (x >= 0 && x < T.MW && y >= 0 && y < T.MH) arr[y * T.MW + x] = 1;
  }

  function evaluate() {
    var m = T.mask;
    if (!m || !m.ok) { setMsg('ما قدرناش نوجدو هاد الشكل، عاود جرّب'); return; }

    var pts = [], i, j;
    for (i = 0; i < T.strokes.length; i++) {
      for (j = 0; j < T.strokes[i].length; j++) pts.push(T.strokes[i][j]);
    }
    if (pts.length < 8) return;

    var k = T.MW / T.cssW;

    var on = 0;
    for (i = 0; i < pts.length; i++) {
      var mx = Math.round(pts[i].x * k), my = Math.round(pts[i].y * k);
      if (mx >= 0 && mx < T.MW && my >= 0 && my < T.MH && m.near[my * T.MW + mx]) on++;
    }
    var accuracy = on / pts.length;

    var trace = new Uint8Array(T.MW * T.MH);
    for (i = 0; i < T.strokes.length; i++) {
      var st = T.strokes[i];
      for (j = 0; j < st.length; j++) {
        var x0 = st[j].x * k, y0 = st[j].y * k;
        mark(trace, Math.round(x0), Math.round(y0));
        if (j > 0) {
          var x1 = st[j - 1].x * k, y1 = st[j - 1].y * k;
          var steps = Math.ceil(Math.hypot(x0 - x1, y0 - y1));
          for (var t = 1; t < steps; t++) {
            mark(trace, Math.round(x1 + (x0 - x1) * t / steps),
                        Math.round(y1 + (y0 - y1) * t / steps));
          }
        }
      }
    }

    var wide = dilate(trace, m.covR, T.MW, T.MH);
    var coreN = 0, covered = 0, q;
    for (q = 0; q < T.MW * T.MH; q++) {
      if (m.core[q]) { coreN++; if (wide[q]) covered++; }
    }
    var coverage = coreN ? covered / coreN : 0;

    var need = T.stage === 'write' ? { cov: 0.40, acc: 0.55 } : { cov: 0.45, acc: 0.60 };
    var pass = coverage >= need.cov && accuracy >= need.acc;
    var stars = 0;
    if (pass) {
      stars = 1;
      if (coverage >= 0.68 && accuracy >= 0.75) stars = 2;
      if (coverage >= 0.82 && accuracy >= 0.88) stars = 3;
    }

    T.result = {
      pass: pass, stars: stars,
      coverage: Math.round(coverage * 100),
      accuracy: Math.round(accuracy * 100)
    };

    paintStars(stars);
    if (pass) {
      if (stars >= 3) setMsg('برافو! كتبتيها مزيان بزاف ⭐⭐⭐');
      else if (stars === 2) setMsg('مزيان! قريبة، كملها شوية ⭐⭐');
      else setMsg('صافي، ولكن عاود باش تكون أحسن ⭐');
    } else if (accuracy < need.acc) {
      setMsg('خرجتي على الشكل، عاود بشوية');
    } else {
      setMsg('باقي ما كملتيهش، عاود تبعو كامل');
    }

    if (stars > 0) {
      var bag = bagFor(T.target.kind);
      var r = rec(bag, T.target.id);
      if (T.stage === 'trace') r.trace = true;
      if (T.stage === 'write') r.write = true;
      if (T.stage === 'watch') r.watch = true;
      if (stars > (r.stars || 0)) { r.stars = stars; saveState(); }
      chime();
      if (stars >= 3) say('p-bravo', 'برافو');
      else if (stars === 2) say('p-mazyan', 'مزيان');
      else say('p-tryagain', 'عاود، قريب');
      awardSticker(false);
      refreshBadges();
      paintHeaderStars();
    } else {
      soft();
    }
    redraw();
  }

  function bagFor(kind) {
    if (kind === 'shape') return state.shapes;
    if (kind === 'number') return state.numbers;
    return state.letters;
  }

  /* ---------------- screens ---------------- */

  var currentScreen = 'scr-home';
  var backStack = [];

  function showScreen(id) {
    var all = document.querySelectorAll('.screen'), i;
    for (i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i].id === id);
    currentScreen = id;
    $('btnBack').hidden = (id === 'scr-home');
    document.body.classList.toggle('tracing', id === 'scr-trace');
    $('main').scrollTop = 0;
    if (id !== 'scr-trace') stopWatch();
    if (id === 'scr-trace') {
      requestAnimationFrame(function () { sizePad(); });
    }
    if (id === 'scr-progress') renderProgress();
    if (id === 'scr-games') renderGames();
  }

  function go(id) {
    if (currentScreen !== id) backStack.push(currentScreen);
    showScreen(id);
  }

  function goBack() {
    var prev = backStack.pop() || 'scr-home';
    showScreen(prev);
  }

  function paintStars(n) {
    var box = $('stars');
    if (!box) return;
    box.innerHTML = '';
    for (var i = 0; i < 3; i++) {
      var s = document.createElement('span');
      s.textContent = i < n ? '★' : '☆';
      if (i < n) s.className = 'on';
      box.appendChild(s);
    }
  }

  function setMsg(t) {
    var m = $('msg');
    if (m) m.textContent = t || '';
  }

  function starsMarkup(n) {
    var out = '';
    for (var i = 0; i < 3; i++) out += i < n ? '<span class="on">★</span>' : '★';
    return out;
  }

  var partyTimer = null;
  function celebrate(msg, emoji) {
    var p = $('party');
    $('partyMsg').textContent = msg;
    $('partyEmoji').textContent = emoji || '🌟';
    p.hidden = false;
    clearTimeout(partyTimer);
    partyTimer = setTimeout(function () { p.hidden = true; }, 1800);
  }

  function awardSticker(force) {
    if (state.stickers.length >= STICKERS.length) return false;
    if (!force && totalStars() < (state.stickers.length + 1) * 3) return false;
    var st = STICKERS[state.stickers.length];
    state.stickers.push(st);
    saveState();
    celebrate('ربحتي ملصق جديد!', st);
    chime();
    return true;
  }

  /* ---------------- grids ---------------- */

  function shapeSvg(shape) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    shape.paths.forEach(function (path) {
      var pl = document.createElementNS(ns, 'polyline');
      pl.setAttribute('points', path.map(function (p) {
        return (p[0] * 100).toFixed(1) + ',' + (p[1] * 100).toFixed(1);
      }).join(' '));
      svg.appendChild(pl);
    });
    return svg;
  }

  function buildGrids() {
    var lg = $('lettersGrid');
    lg.innerHTML = '';
    LETTERS.forEach(function (L, i) {
      var b = el('button', 'cell');
      b.dataset.letter = L.ch;
      b.appendChild(el('span', 'big', L.ch));
      b.appendChild(el('span', 'cap', L.name));
      var st = el('span', 'mini-stars');
      st.innerHTML = starsMarkup(starsOf(state.letters, L.ch));
      b.appendChild(st);
      b.addEventListener('click', function () { openLesson('letters', i); });
      lg.appendChild(b);
    });

    var ng = $('numbersGrid');
    ng.innerHTML = '';
    NUMBERS.forEach(function (N, i) {
      var b = el('button', 'cell');
      b.dataset.number = N.ch;
      b.appendChild(el('span', 'big', N.ch));
      b.appendChild(el('span', 'cap', N.name));
      var st = el('span', 'mini-stars');
      st.innerHTML = starsMarkup(starsOf(state.numbers, N.ch));
      b.appendChild(st);
      b.addEventListener('click', function () { openLesson('numbers', i); });
      ng.appendChild(b);
    });

    var sg = $('shapesGrid');
    sg.innerHTML = '';
    SHAPES.forEach(function (S, i) {
      var b = el('button', 'cell');
      b.dataset.shape = S.id;
      b.appendChild(shapeSvg(S));
      b.appendChild(el('span', 'cap', S.name));
      var st = el('span', 'mini-stars');
      st.innerHTML = starsMarkup(starsOf(state.shapes, S.id));
      b.appendChild(st);
      b.addEventListener('click', function () { openLesson('shapes', i); });
      sg.appendChild(b);
    });
  }

  function refreshBadges() {
    var dl = countDone(state.letters, LETTERS, 'ch');
    var dn = countDone(state.numbers, NUMBERS, 'ch');
    var ds = countDone(state.shapes, SHAPES, 'id');

    $('homeLettersSub').textContent = dl + ' من ' + LETTERS.length + ' كملتي';
    $('homeNumbersSub').textContent = dn + ' من ' + NUMBERS.length + ' كملتي';
    $('lettersCount').textContent = dl + ' من ' + LETTERS.length;
    $('numbersCount').textContent = dn + ' من ' + NUMBERS.length;
    $('shapesCount').textContent = ds + ' من ' + SHAPES.length;

    var cells = document.querySelectorAll('#lettersGrid .cell');
    for (var i = 0; i < cells.length && i < LETTERS.length; i++) {
      var ch = LETTERS[i].ch;
      var s = starsOf(state.letters, ch);
      cells[i].classList.toggle('done', s > 0);
      var m = cells[i].querySelector('.mini-stars');
      if (m) m.innerHTML = starsMarkup(s);
    }
    var ncells = document.querySelectorAll('#numbersGrid .cell');
    for (var j = 0; j < ncells.length && j < NUMBERS.length; j++) {
      var nch = NUMBERS[j].ch;
      var ns = starsOf(state.numbers, nch);
      ncells[j].classList.toggle('done', ns > 0);
      var nm = ncells[j].querySelector('.mini-stars');
      if (nm) nm.innerHTML = starsMarkup(ns);
    }
    var scells = document.querySelectorAll('#shapesGrid .cell');
    for (var k = 0; k < scells.length && k < SHAPES.length; k++) {
      var sid = SHAPES[k].id;
      var ss = starsOf(state.shapes, sid);
      scells[k].classList.toggle('done', ss > 0);
      var sm = scells[k].querySelector('.mini-stars');
      if (sm) sm.innerHTML = starsMarkup(ss);
    }

    if (currentScreen === 'scr-progress') renderProgress();
  }

  /* ---------------- lesson / trace screen ---------------- */

  var lesson = { mode: 'letters', idx: 0 };

  function makeNumberTarget(N) {
    return { kind: 'number', key: 'n:' + N.ch, id: N.ch, ch: N.ch,
             name: N.name, word: '', emoji: '', sound: N.name, n: N.n };
  }

  function openLesson(mode, idx) {
    lesson.mode = mode;
    lesson.idx = idx;
    var target, glyphHtml, name, emoji, wordTxt, speakList;

    if (mode === 'letters') {
      var L = LETTERS[idx];
      target = makeGlyphTarget(L.ch, L.name, L.word, L.emoji, L.sound, L.ch);
      $('traceGlyphBox').innerHTML = '';
      $('traceGlyphBox').appendChild(el('span', '', L.ch));
      name = L.name;
      emoji = L.emoji;
      wordTxt = L.word;
      speakList = [{ id: letterClip(idx, 'name'), text: L.name },
                  { id: letterClip(idx, 'sound'), text: L.sound },
                  { id: letterClip(idx, 'word'), text: L.word }];
    } else if (mode === 'numbers') {
      var N = NUMBERS[idx];
      target = makeNumberTarget(N);
      $('traceGlyphBox').innerHTML = '';
      $('traceGlyphBox').appendChild(el('span', '', N.ch));
      name = N.name;
      emoji = N.n === 0 ? '' : new Array(N.n + 1).join('🍎');
      wordTxt = N.n === 0 ? 'ما كاين والو' : '';
      speakList = [{ id: numberClip(N.n), text: N.name }];
    } else {
      var S = SHAPES[idx];
      target = makeShapeTarget(S);
      var box = $('traceGlyphBox');
      box.innerHTML = '';
      var sv = shapeSvg(S);
      sv.setAttribute('class', 'shape-mini');
      box.appendChild(sv);
      name = S.name;
      emoji = '';
      wordTxt = S.hint;
      speakList = [{ id: null, text: S.hint }];
    }

    $('traceName').textContent = name;
    $('traceEmoji').textContent = emoji;
    $('traceWordTxt').textContent = wordTxt;
    $('traceEmoji').style.fontSize = emoji.length > 6 ? '13px' : '17px';

    $('btnSpeak').onclick = function () {
      saySeq(speakList);
    };

    setStageButtons('watch');
    go('scr-trace');
    preloadLessonClips(mode, idx);
    setTarget(target, 'watch');
    paintStars(0);
    $('padHint').textContent = 'شوف كيفاش كيتكتب';
    setMsg(mode === 'shapes' ? 'شوف الشكل، ونكتبوه من اليمين للشمال' : 'شوف الحرف، ونكتبوه من اليمين للشمال');
    saySeq(speakList);
    paintHeaderStars();
  }

  function paintHeaderStars() {
    var bag = bagFor(lesson.mode === 'shapes' ? 'shape' : (lesson.mode === 'numbers' ? 'number' : 'letter'));
    var id = lesson.mode === 'letters' ? LETTERS[lesson.idx].ch
           : lesson.mode === 'numbers' ? NUMBERS[lesson.idx].ch
           : SHAPES[lesson.idx].id;
    var s = starsOf(bag, id);
    $('traceStars').innerHTML = starsMarkup(s);
  }

  function setStageButtons(stage) {
    var btns = document.querySelectorAll('#stages .stage');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('on', btns[i].dataset.stage === stage);
    }
  }

  function changeStage(stage) {
    setStageButtons(stage);
    setStage(stage);
    if (stage === 'watch') setMsg('شوف الحرف، ونكتبوه من اليمين للشمال');
    else if (stage === 'trace') setMsg('تبع النقط بالصبع');
    else setMsg('كتب الحرف بوحدك');
    paintStars(0);
    if (stage !== 'watch') {
      say(stage === 'write' ? 'p-write' : 'p-trace',
          stage === 'write' ? 'كتب بوحدك' : 'تبع الحرف بصبعك');
    }
  }

  function nextLesson() {
    var list = lesson.mode === 'letters' ? LETTERS : (lesson.mode === 'numbers' ? NUMBERS : SHAPES);
    if (lesson.idx < list.length - 1) {
      openLesson(lesson.mode, lesson.idx + 1);
    } else {
      celebrate('كملتي كلشي! برافو 🎉', '🏆');
      chime();
      goBack();
    }
  }

  /* ---------------- games ---------------- */

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  var pick = { letter: null, locked: false };

  function startPick() {
    go('scr-pick');
    nextPick();
  }

  function nextPick() {
    pick.locked = false;
    var idx = Math.floor(Math.random() * LETTERS.length);
    if (pick.letter && LETTERS[idx].ch === pick.letter.ch) idx = (idx + 5) % LETTERS.length;
    var L = LETTERS[idx];
    pick.letter = L;

    $('pickPic').textContent = L.emoji;
    $('pickWord').textContent = '';
    $('pickMsg').textContent = 'سمع الكلمة وعيّط على الحرف';
    $('pickPic').onclick = function () { say(wordClip(L.word), L.word); };

    var opts = [L];
    while (opts.length < 3) {
      var r = LETTERS[Math.floor(Math.random() * LETTERS.length)];
      var dup = false;
      for (var i = 0; i < opts.length; i++) if (opts[i].ch === r.ch) dup = true;
      if (!dup) opts.push(r);
    }
    shuffle(opts);

    var box = $('pickOptions');
    box.innerHTML = '';
    opts.forEach(function (o) {
      var b = el('button', 'opt', o.ch);
      b.addEventListener('click', function () { answerPick(o, b); });
      box.appendChild(b);
    });

    preloadClips([wordClip(L.word)]);
    say(wordClip(L.word), L.word);
  }

  function answerPick(o, b) {
    if (pick.locked) return;
    var L = pick.letter;
    if (o.ch === L.ch) {
      pick.locked = true;
      b.classList.add('good');
      $('pickWord').textContent = L.word;
      $('pickMsg').textContent = 'برافو! ' + L.word + ' كتبدا بـ ' + L.name;
      chime();
      saySeq([{ id: 'p-bravo', text: 'برافو' }, { id: wordClip(L.word), text: L.word }]);
      state.games.pick = (state.games.pick | 0) + 1;
      saveState();
      awardSticker(false);
      refreshBadges();
      setTimeout(nextPick, 2100);
    } else {
      b.classList.add('bad');
      setTimeout(function () { b.classList.remove('bad'); }, 460);
      soft();
      $('pickMsg').textContent = 'شوف مزيان، عاود جرب';
      say(wordClip(L.word), L.word);
    }
  }

  var order = { seq: [], next: 0 };

  function startOrder() {
    go('scr-order');
    newOrder();
  }

  function newOrder() {
    var start = Math.floor(Math.random() * (LETTERS.length - 4));
    order.seq = LETTERS.slice(start, start + 4);
    order.next = 0;

    var slots = $('orderSlots');
    slots.innerHTML = '';
    order.seq.forEach(function () { slots.appendChild(el('div', 'slot', '')); });

    var tiles = $('orderTiles');
    tiles.innerHTML = '';
    shuffle(order.seq.slice()).forEach(function (L) {
      var b = el('button', 'tile', L.ch);
      b.addEventListener('click', function () { tapOrder(L, b); });
      tiles.appendChild(b);
    });

    $('orderMsg').textContent = 'كليك على الحروف بالترتيب';
  }

  function tapOrder(L, b) {
    if (b.classList.contains('used')) return;
    var want = order.seq[order.next];
    if (L.ch === want.ch) {
      b.classList.add('used');
      var slot = $('orderSlots').children[order.next];
      slot.textContent = L.ch;
      slot.classList.add('filled');
      order.next++;
      pop();
      say(nameClip(L.name), L.name);
      if (order.next === order.seq.length) {
        chime();
        say('p-bravo', 'برافو');
        state.games.order = (state.games.order | 0) + 1;
        saveState();
        awardSticker(false);
        $('orderMsg').textContent = 'برافو! رتّبتي الحروف';
        celebrate('رتّبتي الحروف! 🎉', '🎉');
        refreshBadges();
        setTimeout(newOrder, 2000);
      }
    } else {
      b.classList.add('bad');
      setTimeout(function () { b.classList.remove('bad'); }, 460);
      soft();
      $('orderMsg').textContent = order.next === 0
        ? 'بدا بالحرف اللي كيبدا من اليمين'
        : 'اللي جاي هو اللي من بعد ' + order.seq[order.next - 1].ch;
    }
  }

  function renderGames() {
    $('pickSub').textContent = (state.games.pick | 0) + ' إجابات صحيحة';
    $('orderSub').textContent = (state.games.order | 0) + ' مرات كملتي';
    $('gamesStickers').innerHTML = stickerMarkup();
  }

  function stickerMarkup() {
    if (!state.stickers.length) return 'ما زال ما ربحتي حتى ملصق';
    return state.stickers.map(function (s) {
      return '<span class="st">' + s + '</span>';
    }).join('');
  }

  /* ---------------- progress / parent ---------------- */

  function miniMarkup(list, bag, key, labelKey) {
    return list.map(function (item) {
      var id = item[key];
      var label = item[labelKey || key];
      var s = starsOf(bag, id);
      return '<div class="mini' + (s > 0 ? ' has' : '') + '">' + label +
             '<small>' + (s > 0 ? new Array(s + 1).join('★') : '☆') + '</small></div>';
    }).join('');
  }

  function renderProgress() {
    $('stLetters').textContent = countDone(state.letters, LETTERS, 'ch');
    $('stNumbers').textContent = countDone(state.numbers, NUMBERS, 'ch');
    $('stShapes').textContent = countDone(state.shapes, SHAPES, 'id');
    $('stStars').textContent = totalStars();
    $('progLetters').innerHTML = miniMarkup(LETTERS, state.letters, 'ch');
    $('progNumbers').innerHTML = miniMarkup(NUMBERS, state.numbers, 'ch');
    $('progShapes').innerHTML = miniMarkup(SHAPES, state.shapes, 'id', 'name');
    $('progStickers').innerHTML = stickerMarkup();
    paintSoundButtons();
    var vn = $('voiceNote');
    if (vn) {
      loadVoices();
      vn.hidden = !clipStats.failed;
    }
  }

  function paintSoundButtons() {
    var b1 = $('btnSound');
    var b2 = $('btnSound2');
    b1.textContent = state.sound ? '🔊' : '🔇';
    b1.classList.toggle('muted', !state.sound);
    b2.textContent = state.sound ? 'مفعّلة' : 'مطفية';
    b2.classList.toggle('off', !state.sound);
  }

  function toggleSound() {
    state.sound = !state.sound;
    saveState();
    paintSoundButtons();
    if (!state.sound) {
      stopClip();
      stopSpeech();
      toast('الأصوات مطفية');
    } else {
      toast('الأصوات مفعّلة');
      pop();
    }
  }

  function resetProgress() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = blankState();
    saveState();
    $('confirm').hidden = true;
    buildGrids();
    refreshBadges();
    renderProgress();
    paintSoundButtons();
    toast('تمسح التقدم');
  }

  /* ---------------- wiring ---------------- */

  function wire() {
    $('btnBack').addEventListener('click', goBack);
    $('btnSound').addEventListener('click', toggleSound);
    $('btnSound2').addEventListener('click', toggleSound);

    var menu = document.querySelectorAll('[data-go]');
    for (var i = 0; i < menu.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.dataset.go;
          if (target === 'letters' || target === 'numbers' || target === 'shapes' || target === 'games') pop();
          go('scr-' + target);
        });
      })(menu[i]);
    }

    var games = document.querySelectorAll('[data-game]');
    for (var g = 0; g < games.length; g++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          if (btn.dataset.game === 'pick') startPick();
          else startOrder();
        });
      })(games[g]);
    }

    var stages = document.querySelectorAll('#stages .stage');
    for (var s = 0; s < stages.length; s++) {
      (function (btn) {
        btn.addEventListener('click', function () { changeStage(btn.dataset.stage); });
      })(stages[s]);
    }

    $('btnClear').addEventListener('click', function () {
      T.strokes = [];
      T.result = null;
      paintStars(0);
      setMsg(T.stage === 'watch' ? 'شوف الحرف كيفاش كيتكتب' : (T.stage === 'trace' ? 'تبع النقط بالصبع' : 'كتب الحرف بوحدك'));
      redraw();
      soft();
    });

    $('btnStageNext').addEventListener('click', function () {
      if (T.stage === 'watch') changeStage('trace');
      else if (T.stage === 'trace') changeStage('write');
      else nextLesson();
    });

    $('btnReplay').addEventListener('click', function () { startWatch(); });

    $('btnReset').addEventListener('click', function () { $('confirm').hidden = false; });
    $('confirmNo').addEventListener('click', function () { $('confirm').hidden = true; });
    $('confirmYes').addEventListener('click', resetProgress);

    window.addEventListener('resize', function () {
      if (currentScreen === 'scr-trace') sizePad();
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(function () { if (currentScreen === 'scr-trace') sizePad(); }, 200);
    });

    // unlock the audio context on the first touch, and greet once with the mascot clip
    var unlocked = false, welcomed = false;
    document.addEventListener('pointerdown', function () {
      if (!unlocked) {
        unlocked = true;
        ac();
      }
      if (welcomed || currentScreen !== 'scr-home') return;
      welcomed = true;
      say('p-welcome', 'مرحبا');
    }, { passive: true });

    // praise clips are tiny: warm them up once the app is idle
    var warm = function () { preloadClips(['p-bravo', 'p-mazyan', 'p-tryagain', 'p-welcome', 'p-trace', 'p-write']); };
    if (window.requestIdleCallback) window.requestIdleCallback(warm);
    else setTimeout(warm, 1500);
  }

  /* ---------------- debug / test hook ---------------- */

  function debugApi() {
    window.__horoufi = {
      version: 1,
      screen: function () { return currentScreen; },
      state: function () { return JSON.parse(JSON.stringify(state)); },
      lesson: function () {
        return {
          mode: lesson.mode, idx: lesson.idx, stage: T.stage,
          id: T.target ? T.target.id : null,
          mask: T.mask ? { ok: T.mask.ok, MW: T.MW, MH: T.MH, fit: !!T.mask.fit } : null,
          paths: T.paths ? T.paths.map(function (p) { return p.length; }) : null
        };
      },
      voices: function () { loadVoices(); return voices.map(function (v) { return v.lang; }); },
      hasArabicVoice: function () { loadVoices(); return !!arabicVoice(); },
      soundOn: function () { return state.sound; },
      speak: function (t) { return speak(t); },
      clips: function () {
        var cur = currentClip ? {
          file: String(currentClip.src).split('/').pop(),
          t: Math.round(currentClip.currentTime * 100) / 100,
          dur: Math.round((currentClip.duration || 0) * 100) / 100,
          paused: currentClip.paused
        } : null;
        return { log: clipLog.slice(-20), current: cur, missing: Object.keys(clipMissing),
                 stats: { played: clipStats.played, ended: clipStats.ended, failed: clipStats.failed,
                          fallbacks: clipStats.fallbacks },
                 preloaded: Object.keys(clipCache) };
      },
      lastResult: function () { return T.result; },
      strokeCount: function () { return T.strokes.length; },
      pickAnswer: function () { return pick.letter ? pick.letter.ch : null; },
      orderSeq: function () { return order.seq.map(function (l) { return l.ch; }); },
      orderNext: function () { return order.next; },
      pad: function () {
        return { cssW: T.cssW, cssH: T.cssH, MW: T.MW, MH: T.MH,
                 cw: T.canvas ? T.canvas.width : 0, ch: T.canvas ? T.canvas.height : 0,
                 dpr: T.dpr };
      },
      canvasBox: function () {
        var c = T.canvas, g = c.getContext('2d');
        var d = g.getImageData(0, 0, c.width, c.height).data;
        var x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, x, y, i;
        for (y = 0; y < c.height; y += 2) {
          for (x = 0; x < c.width; x += 2) {
            i = (y * c.width + x) * 4;
            if (d[i + 3] > 10) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        if (x1 < 0) return null;
        return { x0: +(x0 / c.width).toFixed(3), y0: +(y0 / c.height).toFixed(3),
                 x1: +(x1 / c.width).toFixed(3), y1: +(y1 / c.height).toFixed(3) };
      },
      pathsBox: function () {
        if (!T.paths) return null;
        var x0 = 1, y0 = 1, x1 = 0, y1 = 0;
        T.paths.forEach(function (p) {
          p.forEach(function (q) {
            if (q[0] < x0) x0 = q[0];
            if (q[0] > x1) x1 = q[0];
            if (q[1] < y0) y0 = q[1];
            if (q[1] > y1) y1 = q[1];
          });
        });
        return { x0: x0, y0: y0, x1: x1, y1: y1, n: T.paths.length };
      },
      go: function (id) { go(id); },
      openLesson: function (mode, i) { openLesson(mode, i); },
      stage: function (s) { changeStage(s); },
      simulateTrace: function () {
        if (!T.mask || !T.mask.ok || !T.paths || !T.paths.length) return { error: 'no target' };
        T.strokes = [];
        T.paths.forEach(function (poly) {
          var st = [];
          for (var i = 1; i < poly.length; i++) {
            var a = poly[i - 1], b = poly[i];
            for (var s = 0; s <= 12; s++) {
              var f = s / 12;
              st.push({
                x: (a[0] + (b[0] - a[0]) * f) * T.cssW,
                y: (a[1] + (b[1] - a[1]) * f) * T.cssH
              });
            }
          }
          T.strokes.push(st);
        });
        evaluate();
        return T.result;
      }
    };
  }

  /* ---------------- init ---------------- */

  function init() {
    loadState();
    padInit();
    buildGrids();
    wire();
    refreshBadges();
    paintSoundButtons();
    paintStars(0);
    debugApi();
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
