"use strict";
/* 難民キャラガチャ
   キャラデータ：ふわりキャラ図鑑（全85人）の名前・作者・性別のみを使用。
   img は将来、図鑑のデータファイルが手に入ったら実画像のパスを入れる欄（今は空＝イニシャルアバター表示）。
   PixAIプロンプトは誰の分も表示しない。全員「図鑑で紹介を見る」ボタンで図鑑へ案内する。 */
const ATLAS_URL = "https://fuwari-character-atlas.constantnarwhal.chatgpt.site/";
const SAVE_KEY = "nanminGachaV1";

const CHARACTERS = [
  { name: "神崎柴人", author: "白米", gender: "男性", img: "" },
  { name: "紫ノ宮透花", author: "残機", gender: "女性", img: "" },
  { name: "猪谷カナメ", author: "西陣織", gender: "無性", img: "" },
  { name: "黒峰友都", author: "花粉症", gender: "男性", img: "" },
  { name: "穂高", author: "ヒカリ", gender: "男性", img: "" },
  { name: "ネロ", author: "ものもの汰", gender: "男性", img: "" },
  { name: "小鳥遊日和", author: "ぱんだ", gender: "女性", img: "" },
  { name: "小鳥遊夕", author: "ぱんだ", gender: "女性", img: "" },
  { name: "雷霆黒瀬", author: "残機", gender: "男性", img: "" },
  { name: "羅兎", author: "烏龍茶", gender: "不明", img: "" },
  { name: "ヤツリ", author: "残機", gender: "女性", img: "" },
  { name: "テンマ", author: "見つけた", gender: "男性", img: "" },
  { name: "シンハイ", author: "サクラサク", gender: "男性", img: "" },
  { name: "御玉漆荼", author: "さにむさん", gender: "無性", img: "" },
  { name: "名板朱鷺", author: "西陣織", gender: "男性", img: "" },
  { name: "神琴", author: "おれうなぎ食いてえ", gender: "男性", img: "" },
  { name: "シャッテ・ガトーブラン", author: "ヨソロー", gender: "無性", img: "" },
  { name: "陳景行", author: "ヒカリ", gender: "男性", img: "" },
  { name: "陳浩然", author: "ヒカリ", gender: "男性", img: "" },
  { name: "王鋼牙", author: "残機", gender: "男性", img: "" },
  { name: "アリス", author: "ぱんだ", gender: "女性", img: "" },
  { name: "仮名2025", author: "ぱんだ", gender: "不明", img: "" },
  { name: "白清瑶", author: "めると", gender: "女性", img: "" },
  { name: "白清玄", author: "めると", gender: "男性", img: "" },
  { name: "灰音ねう", author: "花粉症", gender: "無性", img: "" },
  { name: "皇帝", author: "ムー", gender: "男性", img: "" },
  { name: "燦", author: "ものもの汰", gender: "男性", img: "" },
  { name: "マシロ", author: "ものもの汰", gender: "女性", img: "" },
  { name: "カペラ", author: "さにむさん", gender: "不明", img: "" },
  { name: "ヨモギ", author: "ヨソロー", gender: "男性", img: "" },
  { name: "ハティ・バレンタイン", author: "おしまいだらけ！", gender: "女性", img: "" },
  { name: "李美霞", author: "残機", gender: "女性", img: "" },
  { name: "麗華", author: "おれうなぎ食いてえ", gender: "無性", img: "" },
  { name: "淡白瓏", author: "是が非", gender: "女性", img: "" },
  { name: "央亜蘭", author: "西陣織", gender: "男性", img: "" },
  { name: "ミィ", author: "ものもの汰", gender: "女性", img: "" },
  { name: "流彼", author: "おしまいだらけ！", gender: "女性", img: "" },
  { name: "セフィリオ", author: "ものもの汰", gender: "男性", img: "" },
  { name: "ゼロ", author: "ムー", gender: "無性", img: "" },
  { name: "エン", author: "ものもの汰", gender: "女性", img: "" },
  { name: "ステラ・アーチェル", author: "残機", gender: "女性", img: "" },
  { name: "オーレリア・クロス", author: "ヒカリ", gender: "男性", img: "" },
  { name: "西園寺詩織", author: "ぱんだ", gender: "女性", img: "" },
  { name: "柳璃蛇", author: "是が非", gender: "男性", img: "" },
  { name: "花崎愛留", author: "めると", gender: "男性", img: "" },
  { name: "郭紫華", author: "ゆんゆん", gender: "女性", img: "" },
  { name: "華園棘薔薇", author: "ぱんだ", gender: "男性", img: "" },
  { name: "アラン", author: "残機", gender: "女性", img: "" },
  { name: "天子", author: "ヒカリ", gender: "男性", img: "" },
  { name: "櫻花", author: "サクラサク", gender: "女性", img: "" },
  { name: "本郷正義", author: "ムー", gender: "男性", img: "" },
  { name: "梶原奏翔", author: "西陣織", gender: "男性", img: "" },
  { name: "ヴィル", author: "ヒカリ", gender: "男性", img: "" },
  { name: "セラクス・アーティウム", author: "是が非", gender: "男性", img: "" },
  { name: "フィクス・アイデルハイド", author: "是が非", gender: "女性", img: "" },
  { name: "リルル", author: "おしまいだらけ！", gender: "女性", img: "" },
  { name: "胡蝶", author: "おしまいだらけ！", gender: "無性", img: "" },
  { name: "ものもの汰", author: "ものもの汰", gender: "女性", img: "" },
  { name: "氷雨シウ", author: "おしまいだらけ！", gender: "男性", img: "" },
  { name: "さにむ", author: "さにむさん", gender: "女性", img: "" },
  { name: "塘坂蒿", author: "さにむさん", gender: "男性", img: "" },
  { name: "永眠スヤ", author: "残機", gender: "女性", img: "" },
  { name: "阿村悠", author: "さにむさん", gender: "男性", img: "" },
  { name: "アムドゥキアス", author: "さにむさん", gender: "男性", img: "" },
  { name: "梶原隼人", author: "西陣織", gender: "男性", img: "" },
  { name: "梶原遥斗", author: "西陣織", gender: "男性", img: "" },
  { name: "シャリー・マーシャ", author: "残機", gender: "女性", img: "" },
  { name: "マリアリリス・ベル・フォンテーヌ", author: "残機", gender: "女性", img: "" },
  { name: "ムンネ", author: "さにむさん", gender: "その他", img: "" },
  { name: "無名", author: "ヨソロー", gender: "無性", img: "" },
  { name: "永眠スイ", author: "彗月", gender: "女性", img: "" },
  { name: "狼矢ソーカ", author: "おしまいだらけ！", gender: "男性", img: "" },
  { name: "イデア", author: "ゆんゆん", gender: "女性", img: "" },
  { name: "甘愚ろあ", author: "解剖ガール", gender: "男性", img: "" },
  { name: "アカリ", author: "ヒカリ", gender: "女性", img: "" },
  { name: "レスティラ・レリクウィア", author: "是が非", gender: "女性", img: "" },
  { name: "苏辰宇", author: "残機", gender: "男性", img: "" },
  { name: "影月トワ", author: "残機", gender: "男性", img: "" },
  { name: "エリア", author: "おしまいだらけ！", gender: "女性", img: "" },
  { name: "フィアー・アングライフェン", author: "是が非", gender: "男性", img: "" },
  { name: "黒瀬", author: "残機", gender: "男性", img: "" },
  { name: "マテ", author: "おしまいだらけ！", gender: "女性", img: "" },
  { name: "ライオット・ヴァレンタイン", author: "ゆんゆん", gender: "男性", img: "" },
  { name: "インホァ", author: "サクラサク", gender: "女性", img: "" },
  { name: "りな", author: "おしまいだらけ！", gender: "女性", img: "" }
];
CHARACTERS.forEach((c, i) => { c.id = i; });

const PALETTE = ["#f2607e", "#f59e4c", "#f2c230", "#7bc96f", "#3fbfae", "#3f9fd8", "#6f7fe0", "#a06fe0", "#e06fb0", "#8a6f4d", "#5a7f9e", "#d85a4c"];
const CAP_COLORS = ["#f2607e", "#3f9fd8", "#f2c230", "#7bc96f", "#a06fe0", "#f59e4c", "#3fbfae", "#e06fb0"];

function colorFor(c) {
  let h = 0;
  const s = c.name + "|" + c.author;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}
function initialFor(c) { return Array.from(c.name)[0] || "？"; }

/* 保存 */
let save = { obtained: [], spins: 0 };
try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) { const p = JSON.parse(raw); if (p && Array.isArray(p.obtained)) save = p; }
} catch (e) { /* 保存が壊れていたら最初から */ }
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }
function hasChar(id) { return save.obtained.indexOf(id) !== -1; }

/* 要素 */
const $ = (id) => document.getElementById(id);
const dome = $("dome"), knob = $("knob"), tray = $("tray"), trayHint = $("tray-hint");
const openingEl = $("opening"), openingCapsule = $("opening-capsule");
const resultEl = $("result");

/* ドームのカプセル生成 */
(function buildDome() {
  const positions = [];
  for (let row = 0; row < 5; row++) {
    const per = 6 - (row > 2 ? row - 2 : 0);
    for (let col = 0; col < per; col++) positions.push({ row, col, per });
  }
  positions.forEach((p, i) => {
    const d = document.createElement("div");
    d.className = "capsule";
    const size = 46 + ((i * 7) % 14);
    d.style.width = size + "px"; d.style.height = size + "px";
    const col = CAP_COLORS[i % CAP_COLORS.length];
    d.style.background = "linear-gradient(180deg, " + col + " 0 50%, #ffffff 50% 100%)";
    d.style.left = (6 + (p.col + 0.5) * (88 / p.per) + ((i * 13) % 5)) + "%";
    d.style.bottom = (8 + p.row * 19) + "%";
    d.style.transform = "translateX(-50%) rotate(" + ((i * 37) % 50 - 25) + "deg)";
    d.style.animationDelay = ((i % 7) * 0.05) + "s";
    dome.appendChild(d);
  });
})();

/* 画面切替 */
function showScreen(which) {
  $("screen-gacha").classList.toggle("hidden", which !== "gacha");
  $("screen-collection").classList.toggle("hidden", which !== "collection");
  $("nav-gacha").classList.toggle("active", which === "gacha");
  $("nav-collection").classList.toggle("active", which === "collection");
  if (which === "collection") renderGrid();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$("nav-gacha").addEventListener("click", () => showScreen("gacha"));
$("nav-collection").addEventListener("click", () => showScreen("collection"));
$("btn-to-collection").addEventListener("click", () => showScreen("collection"));

function updateProgress() {
  const t = save.obtained.length + " / " + CHARACTERS.length;
  $("progress-count").textContent = t;
  $("progress-count-2").textContent = t;
}

/* ガチャの流れ：idle -> turning -> dropped -> opening -> revealed */
let phase = "idle";
let currentChar = null;
let currentIsNew = false;
let knobAngle = 0;
let dragStart = null;

function pickChar() { return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]; }

function startTurn() {
  if (phase !== "idle") return;
  phase = "turning";
  resultEl.classList.add("hidden");
  openingEl.classList.add("hidden");
  tray.querySelectorAll(".tray-capsule").forEach((el) => el.remove());
  trayHint.classList.remove("hidden");
  trayHint.textContent = "ガチャガチャ…";
  knobAngle += 360;
  knob.style.transform = "rotate(" + knobAngle + "deg)";
  dome.classList.remove("shake"); void dome.offsetWidth; dome.classList.add("shake");
  currentChar = pickChar();
  setTimeout(dropCapsule, 800);
}

function dropCapsule() {
  phase = "dropped";
  trayHint.textContent = "カプセルが出てきたよ。タップして開けてね。";
  const cap = document.createElement("button");
  cap.type = "button";
  cap.className = "tray-capsule";
  cap.setAttribute("aria-label", "出てきたカプセル");
  const col = colorFor(currentChar);
  cap.style.background = "linear-gradient(180deg, " + col + " 0 50%, #ffffff 50% 100%)";
  cap.addEventListener("click", openCapsule);
  tray.appendChild(cap);
}

function openCapsule() {
  if (phase !== "dropped") return;
  phase = "opening";
  tray.querySelectorAll(".tray-capsule").forEach((el) => el.remove());
  trayHint.textContent = "ハンドルを回すと、また回せるよ。";
  openingCapsule.querySelector(".cap-top").style.background = colorFor(currentChar);
  openingEl.classList.remove("hidden");
  openingEl.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(showResult, 1250);
}

function fillAvatar(el, initialEl, c) {
  el.style.background = colorFor(c);
  if (c.img) {
    el.innerHTML = "";
    const im = document.createElement("img");
    im.src = c.img; im.alt = c.name;
    el.appendChild(im);
  } else {
    el.innerHTML = "";
    const s = document.createElement("span");
    s.textContent = initialFor(c);
    el.appendChild(s);
  }
}

function showResult() {
  phase = "idle";
  openingEl.classList.add("hidden");
  currentIsNew = !hasChar(currentChar.id);
  if (currentIsNew) { save.obtained.push(currentChar.id); }
  save.spins++;
  persist(); updateProgress();
  $("new-badge").classList.toggle("hidden", !currentIsNew);
  fillAvatar($("result-avatar"), $("result-initial"), currentChar);
  $("result-name").textContent = currentChar.name;
  $("result-author").textContent = "by " + currentChar.author;
  $("result-gender").textContent = currentChar.gender;
  $("copy-note").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.scrollIntoView({ behavior: "smooth", block: "center" });
}

knob.addEventListener("click", () => { if (!dragMoved) startTurn(); });
knob.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); startTurn(); } });

/* ドラッグで回す */
let dragMoved = false;
knob.addEventListener("pointerdown", (e) => {
  dragStart = { x: e.clientX, y: e.clientY };
  dragMoved = false;
  knob.setPointerCapture(e.pointerId);
});
knob.addEventListener("pointermove", (e) => {
  if (!dragStart || phase !== "idle") return;
  const dx = e.clientX - dragStart.x, dy = e.clientY - dragStart.y;
  if (Math.abs(dx) + Math.abs(dy) > 26) {
    dragMoved = true;
    knob.style.transform = "rotate(" + (knobAngle + dx + dy) + "deg)";
  }
});
knob.addEventListener("pointerup", (e) => {
  if (dragStart && dragMoved) {
    knob.style.transform = "rotate(" + knobAngle + "deg)";
    startTurn();
  }
  dragStart = null;
  setTimeout(() => { dragMoved = false; }, 50);
});

$("btn-again").addEventListener("click", () => {
  resultEl.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(startTurn, 350);
});

/* 図鑑リンク：名前をコピーしてから図鑑を開く */
function copyName(name) {
  const done = () => showToast();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(name).then(done).catch(() => fallbackCopy(name, done));
  } else { fallbackCopy(name, done); }
}
function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  done();
}
let toastTimer = null;
function showToast() {
  const t = $("toast");
  t.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add("hidden"), 2600);
}
function openAtlas(c, noteEl) {
  copyName(c.name);
  if (noteEl) noteEl.classList.remove("hidden");
  window.open(ATLAS_URL, "_blank", "noopener");
}
$("btn-atlas").addEventListener("click", () => { if (currentChar) openAtlas(currentChar, $("copy-note")); });

/* 図鑑グリッド */
function renderGrid() {
  const q = $("search").value.trim();
  const grid = $("grid");
  grid.innerHTML = "";
  let shown = 0;
  CHARACTERS.forEach((c) => {
    if (q && c.name.indexOf(q) === -1 && c.author.indexOf(q) === -1) return;
    shown++;
    const got = hasChar(c.id);
    const card = document.createElement(got ? "button" : "div");
    card.className = "card" + (got ? "" : " locked");
    if (got) card.type = "button";
    const av = document.createElement("div");
    av.className = "avatar";
    if (got) {
      av.style.background = colorFor(c);
      if (c.img) { const im = document.createElement("img"); im.src = c.img; im.alt = c.name; av.appendChild(im); }
      else av.textContent = initialFor(c);
    } else { av.textContent = "？"; }
    const nm = document.createElement("div");
    nm.className = "cname"; nm.textContent = got ? c.name : "？？？";
    const au = document.createElement("div");
    au.className = "cauthor"; au.textContent = got ? "by " + c.author : "まだ出会っていないよ";
    card.appendChild(av); card.appendChild(nm); card.appendChild(au);
    if (got) card.addEventListener("click", () => openModal(c));
    grid.appendChild(card);
  });
  $("no-hit").classList.toggle("hidden", shown !== 0);
}
$("search").addEventListener("input", renderGrid);

/* 詳細モーダル */
let modalChar = null;
function openModal(c) {
  modalChar = c;
  fillAvatar($("modal-avatar"), $("modal-initial"), c);
  $("modal-name").textContent = c.name;
  $("modal-author").textContent = "by " + c.author;
  $("modal-gender").textContent = c.gender;
  $("modal-copy-note").classList.add("hidden");
  $("modal").classList.remove("hidden");
}
$("modal-close").addEventListener("click", () => $("modal").classList.add("hidden"));
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) $("modal").classList.add("hidden"); });
$("modal-atlas").addEventListener("click", () => { if (modalChar) openAtlas(modalChar, $("modal-copy-note")); });

updateProgress();
