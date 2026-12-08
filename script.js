"use strict";
/* 難民キャラガチャ
   キャラデータ：ふわりキャラ図鑑（全113人）の名前・作者・性別のみを使用。
   img は図鑑のアイコン画像（images/char-番号.jpg）。
   PixAIプロンプトは誰の分も表示しない。全員「図鑑で紹介を見る」ボタンで図鑑へ案内する。 */
const ATLAS_URL = "https://fuwari-character-atlas.constantnarwhal.chatgpt.site/";
const SAVE_KEY = "nanminGachaV1";

const CHARACTERS = [
  { name: "神崎柴人", author: "白米", gender: "男性", img: "images/char-000.jpg" },
  { name: "紫ノ宮透花", author: "残機", gender: "女性", img: "images/char-001.jpg" },
  { name: "猪谷カナメ", author: "西陣織", gender: "無性", img: "images/char-002.jpg" },
  { name: "黒峰友都", author: "花粉症", gender: "男性", img: "images/char-003.jpg" },
  { name: "穂高", author: "ヒカリ", gender: "男性", img: "images/char-004.jpg" },
  { name: "ネロ", author: "ものもの汰", gender: "男性", img: "images/char-005.jpg" },
  { name: "小鳥遊日和", author: "ぱんだ", gender: "女性", img: "images/char-006.jpg" },
  { name: "小鳥遊夕", author: "ぱんだ", gender: "女性", img: "images/char-007.jpg" },
  { name: "雷霆黒瀬", author: "残機", gender: "男性", img: "images/char-008.jpg" },
  { name: "羅兎", author: "烏龍茶", gender: "不明", img: "images/char-009.jpg" },
  { name: "ヤツリ", author: "残機", gender: "女性", img: "images/char-010.jpg" },
  { name: "テンマ", author: "見つけた", gender: "男性", img: "images/char-011.jpg" },
  { name: "シンハイ", author: "サクラサク", gender: "男性", img: "images/char-012.jpg" },
  { name: "御玉漆荼", author: "さにむさん", gender: "無性", img: "images/char-013.jpg" },
  { name: "名板朱鷺", author: "西陣織", gender: "男性", img: "images/char-014.jpg" },
  { name: "神琴", author: "おれうなぎ食いてえ", gender: "男性", img: "images/char-015.jpg" },
  { name: "シャッテ・ガトーブラン", author: "ヨソロー", gender: "無性", img: "images/char-016.jpg" },
  { name: "陳景行", author: "ヒカリ", gender: "男性", img: "images/char-017.jpg" },
  { name: "陳浩然", author: "ヒカリ", gender: "男性", img: "images/char-018.jpg" },
  { name: "王鋼牙", author: "残機", gender: "男性", img: "images/char-019.jpg" },
  { name: "アリス", author: "ぱんだ", gender: "女性", img: "images/char-020.jpg" },
  { name: "仮名2025", author: "ぱんだ", gender: "不明", img: "images/char-021.jpg" },
  { name: "白清瑶", author: "めると", gender: "女性", img: "images/char-022.jpg" },
  { name: "白清玄", author: "めると", gender: "男性", img: "images/char-023.jpg" },
  { name: "灰音ねう", author: "花粉症", gender: "無性", img: "images/char-024.jpg" },
  { name: "皇帝", author: "ムー", gender: "男性", img: "images/char-025.jpg" },
  { name: "燦", author: "ものもの汰", gender: "男性", img: "images/char-026.jpg" },
  { name: "マシロ", author: "ものもの汰", gender: "女性", img: "images/char-027.jpg" },
  { name: "カペラ", author: "さにむさん", gender: "不明", img: "images/char-028.jpg" },
  { name: "ヨモギ", author: "ヨソロー", gender: "男性", img: "images/char-029.jpg" },
  { name: "ハティ・バレンタイン", author: "おしまいだらけ！", gender: "女性", img: "images/char-030.jpg" },
  { name: "李美霞", author: "残機", gender: "女性", img: "images/char-031.jpg" },
  { name: "麗華", author: "おれうなぎ食いてえ", gender: "無性", img: "images/char-032.jpg" },
  { name: "淡白瓏", author: "是が非", gender: "女性", img: "images/char-033.jpg" },
  { name: "央亜蘭", author: "西陣織", gender: "男性", img: "images/char-034.jpg" },
  { name: "ミィ", author: "ものもの汰", gender: "女性", img: "images/char-035.jpg" },
  { name: "流彼", author: "おしまいだらけ！", gender: "女性", img: "images/char-036.jpg" },
  { name: "セフィリオ", author: "ものもの汰", gender: "男性", img: "images/char-037.jpg" },
  { name: "ゼロ", author: "ムー", gender: "無性", img: "images/char-038.jpg" },
  { name: "エン", author: "ものもの汰", gender: "女性", img: "images/char-039.jpg" },
  { name: "ステラ・アーチェル", author: "残機", gender: "女性", img: "images/char-040.jpg" },
  { name: "オーレリア・クロス", author: "ヒカリ", gender: "男性", img: "images/char-041.jpg" },
  { name: "西園寺詩織", author: "ぱんだ", gender: "女性", img: "images/char-042.jpg" },
  { name: "柳璃蛇", author: "是が非", gender: "男性", img: "images/char-043.jpg" },
  { name: "花崎愛留", author: "めると", gender: "男性", img: "images/char-044.jpg" },
  { name: "郭紫華", author: "ゆんゆん", gender: "女性", img: "images/char-045.jpg" },
  { name: "華園棘薔薇", author: "ぱんだ", gender: "男性", img: "images/char-046.jpg" },
  { name: "アラン", author: "残機", gender: "女性", img: "images/char-047.jpg" },
  { name: "天子", author: "ヒカリ", gender: "男性", img: "images/char-048.jpg" },
  { name: "櫻花", author: "サクラサク", gender: "女性", img: "images/char-049.jpg" },
  { name: "本郷正義", author: "ムー", gender: "男性", img: "images/char-050.jpg" },
  { name: "梶原奏翔", author: "西陣織", gender: "男性", img: "images/char-051.jpg" },
  { name: "ヴィル", author: "ヒカリ", gender: "男性", img: "images/char-052.jpg" },
  { name: "セラクス・アーティウム", author: "是が非", gender: "男性", img: "images/char-053.jpg" },
  { name: "フィクス・アイデルハイド", author: "是が非", gender: "女性", img: "images/char-054.jpg" },
  { name: "リルル", author: "おしまいだらけ！", gender: "女性", img: "images/char-055.jpg" },
  { name: "胡蝶", author: "おしまいだらけ！", gender: "無性", img: "images/char-056.jpg" },
  { name: "ものもの汰", author: "ものもの汰", gender: "女性", img: "images/char-057.jpg" },
  { name: "氷雨シウ", author: "おしまいだらけ！", gender: "男性", img: "images/char-058.jpg" },
  { name: "さにむ", author: "さにむさん", gender: "女性", img: "images/char-059.jpg" },
  { name: "塘坂蒿", author: "さにむさん", gender: "男性", img: "images/char-060.jpg" },
  { name: "永眠スヤ", author: "残機", gender: "女性", img: "images/char-061.jpg" },
  { name: "阿村悠", author: "さにむさん", gender: "男性", img: "images/char-062.jpg" },
  { name: "アムドゥキアス", author: "さにむさん", gender: "男性", img: "images/char-063.jpg" },
  { name: "梶原隼人", author: "西陣織", gender: "男性", img: "images/char-064.jpg" },
  { name: "梶原遥斗", author: "西陣織", gender: "男性", img: "images/char-065.jpg" },
  { name: "シャリー・マーシャ", author: "残機", gender: "女性", img: "images/char-066.jpg" },
  { name: "マリアリリス・ベル・フォンテーヌ", author: "残機", gender: "女性", img: "images/char-067.jpg" },
  { name: "ムンネ", author: "さにむさん", gender: "その他", img: "images/char-068.jpg" },
  { name: "無名", author: "ヨソロー", gender: "無性", img: "images/char-069.jpg" },
  { name: "永眠スイ", author: "彗月", gender: "女性", img: "images/char-070.jpg" },
  { name: "狼矢ソーカ", author: "おしまいだらけ！", gender: "男性", img: "images/char-071.jpg" },
  { name: "イデア", author: "ゆんゆん", gender: "女性", img: "images/char-072.jpg" },
  { name: "甘愚ろあ", author: "解剖ガール", gender: "男性", img: "images/char-073.jpg" },
  { name: "アカリ", author: "ヒカリ", gender: "女性", img: "images/char-074.jpg" },
  { name: "レスティラ・レリクウィア", author: "是が非", gender: "女性", img: "images/char-075.jpg" },
  { name: "苏辰宇", author: "残機", gender: "男性", img: "images/char-076.jpg" },
  { name: "影月トワ", author: "残機", gender: "男性", img: "images/char-077.jpg" },
  { name: "エリア", author: "おしまいだらけ！", gender: "女性", img: "images/char-078.jpg" },
  { name: "フィアー・アングライフェン", author: "是が非", gender: "男性", img: "images/char-079.jpg" },
  { name: "黒瀬", author: "残機", gender: "男性", img: "images/char-080.jpg" },
  { name: "マテ", author: "おしまいだらけ！", gender: "女性", img: "images/char-081.jpg" },
  { name: "ライオット・ヴァレンタイン", author: "ゆんゆん", gender: "男性", img: "images/char-082.jpg" },
  { name: "インホァ", author: "サクラサク", gender: "女性", img: "images/char-083.jpg" },
  { name: "りな", author: "おしまいだらけ！", gender: "女性", img: "images/char-084.jpg" },
  { name: "ミュータンテリカル", author: "おしまいだらけ！", gender: "女性", img: "images/char-085.jpg" },
  { name: "メドゥアロ", author: "おしまいだらけ！", gender: "女性", img: "images/char-086.jpg" },
  { name: "フォーチュンクラバ", author: "おしまいだらけ！", gender: "女性", img: "images/char-087.jpg" },
  { name: "オキナ", author: "おしまいだらけ！", gender: "女性", img: "images/char-088.jpg" },
  { name: "セレナ・カーリン", author: "烏龍茶", gender: "女性", img: "images/char-089.jpg" },
  { name: "ノア・アルゼイン", author: "花粉症", gender: "男性", img: "images/char-090.jpg" },
  { name: "ルベドラルゴン", author: "おしまいだらけ！", gender: "男性", img: "images/char-091.jpg" },
  { name: "ルミリス・アラル", author: "是が非", gender: "女性", img: "images/char-092.jpg" },
  { name: "ルシアン・ヴァロア", author: "ファルファッレ", gender: "男性", img: "images/char-093.jpg" },
  { name: "懸糸", author: "さにむさん", gender: "男性", img: "images/char-094.jpg" },
  { name: "アイネ", author: "おしまいだらけ！", gender: "女性", img: "images/char-095.jpg" },
  { name: "フェン", author: "おしまいだらけ！", gender: "女性", img: "images/char-096.jpg" },
  { name: "ネオ", author: "残機", gender: "男性", img: "images/char-097.jpg" },
  { name: "ダークグラトニー", author: "おしまいだらけ！", gender: "女性", img: "images/char-098.jpg" },
  { name: "イイズナ", author: "ヒガン 303.2", gender: "男性", img: "images/char-099.jpg" },
  { name: "スパークアンバー", author: "おしまいだらけ！", gender: "男性", img: "images/char-100.jpg" },
  { name: "優來", author: "さにむさん", gender: "男性", img: "images/char-101.jpg" },
  { name: "ラストライト・パレード", author: "ゆんゆん", gender: "女性", img: "images/char-102.jpg" },
  { name: "ヘライロ", author: "ゆんゆん", gender: "男性", img: "images/char-103.jpg" },
  { name: "タナカ", author: "ヒカリ", gender: "男性", img: "images/char-104.jpg" },
  { name: "珌", author: "さつき", gender: "男性", img: "images/char-105.jpg" },
  { name: "柚", author: "さつき", gender: "男性", img: "images/char-106.jpg" },
  { name: "縁", author: "さつき", gender: "男性", img: "images/char-107.jpg" },
  { name: "ラグシャ", author: "さにむさん", gender: "男性", img: "images/char-108.jpg" },
  { name: "彗", author: "さつき", gender: "男性", img: "images/char-109.jpg" },
  { name: "結愛", author: "ものもの汰", gender: "女性", img: "images/char-110.jpg" },
  { name: "アルベルト・ゲヘナ", author: "おしまいだらけ！", gender: "女性", img: "images/char-111.jpg" },
  { name: "レミ", author: "白米", gender: "男性", img: "images/char-112.jpg" },
  { name: "小雪", author: "烏龍茶", gender: "女性", img: "images/char-113.jpg" },
  { name: "霜禍", author: "サクラサク", gender: "男性", img: "images/char-114.jpg" },
  { name: "家島風飛", author: "さにむさん", gender: "女性", img: "images/char-115.jpg" },
  { name: "エルフィーナ", author: "おしまいだらけ！", gender: "女性", img: "images/char-116.jpg" },
  { name: "レイシャ・ウィラス", author: "残機", gender: "男性", img: "images/char-117.jpg" },
  { name: "Rt", author: "横木 零", gender: "女性", img: "images/char-118.jpg" },
  { name: "ヴェルク", author: "かたつむり", gender: "男性", img: "images/char-119.jpg" },
  { name: "眠ヶ谷眠夢", author: "幽眠", gender: "女性", img: "images/char-120.jpg" },
  { name: "藤田晴音", author: "ムー", gender: "男性", img: "images/char-121.jpg" },
  { name: "西園寺たけし", author: "ムー", gender: "男性", img: "images/char-122.jpg" },
  { name: "田中冷夜", author: "ムー", gender: "男性", img: "images/char-123.jpg" },
  { name: "手絡結布", author: "ファルファッレ", gender: "男性", img: "images/char-124.jpg" },
  { name: "棺ヶ谷幽", author: "幽眠", gender: "男性", img: "images/char-125.jpg" },
  { name: "ファル", author: "ファルファッレ", gender: "女性", img: "images/char-126.jpg" },
  { name: "横木零", author: "横木 零", gender: "その他", img: "images/char-127.jpg" }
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

/* 図鑑リンク：図鑑のそのキャラのカード位置まで自動でスクロールするURLを開く。
   図鑑にはキャラ別URLもモーダルへの直リンクもない（2026-12-01に ?q= / ?search= /
   ?name= / #名前 / テキストフラグメントの5形式を実地検証済み）。唯一効いた
   テキストフラグメント（#:~:text=名前）でカードまで飛ばし、名前を光らせる。
   あとはカードを1回タップすれば紹介モーダルが開く。
   注意：図鑑側の表示と名前がそのまま一致しないキャラがいる（名字と名前が
   分かれて表示される等）。そのキャラは JUMP_FRAG に飛び先の文字列を登録する。
   値に「,」が含まれる場合は「前半,後半」の範囲形式、含まれない場合は
   その文字列そのまま（空白入りあり）で飛ばす。すべて実地検証済みの対応表。
   新キャラ追加時も、図鑑のカード表示を見て、名前そのままで飛ばなそうなら
   ここに足すこと（方式は tools/AUTO_UPDATE.md 参照）。 */
const JUMP_FRAG = {
  "紫ノ宮透花": "紫ノ宮,透花",
  "黒峰友都": "黒峰,友都",
  "雷霆黒瀬": "雷霆,黒瀬",
  "御玉漆荼": "御玉,漆荼",
  "陳景行": "陳,景行",
  "陳浩然": "陳,浩然",
  "王鋼牙": "王,鋼牙",
  "灰音ねう": "灰音,ねう",
  "皇帝": "皇,帝",
  "淡白瓏": "淡白,瓏",
  "柳璃蛇": "柳,璃蛇",
  "郭紫華": "郭,紫華",
  "塘坂蒿": "塘坂,蒿",
  "永眠スヤ": "永眠,スヤ",
  "甘愚ろあ": "甘愚,ろあ",
  "影月トワ": "影月,トワ",
  "花崎愛留": "花崎,愛留",
  "華園棘薔薇": "華園,棘薔薇",
  "本郷正義": "本郷,正義",
  "阿村悠": "阿村,悠",
  "小鳥遊日和": "小鳥遊 日和",
  "小鳥遊夕": "小鳥遊 夕",
  "梶原奏翔": "梶原 奏翔",
  "梶原隼人": "梶原 隼人",
  "永眠スイ": "永眠 スイ",
  "家島風飛": "家島,風飛",
  "藤田晴音": "藤田,晴音",
  "西園寺たけし": "西園寺,たけし",
  "田中冷夜": "田中,冷夜",
  "手絡結布": "手絡,結布",
  "棺ヶ谷幽": "棺ヶ谷,幽",
  "横木零": "横木,零"
};
function atlasUrlFor(c) {
  let frag;
  const j = JUMP_FRAG[c.name];
  if (j && j.indexOf(",") !== -1) {
    const p = j.split(",");
    frag = encodeURIComponent(p[0]) + "," + encodeURIComponent(p[1]);
  } else if (j) {
    frag = encodeURIComponent(j);
  } else if (c.name.indexOf("・") !== -1) {
    const p = c.name.split("・");
    frag = encodeURIComponent(p[0]) + "," + encodeURIComponent(p.slice(1).join("・"));
  } else {
    frag = encodeURIComponent(c.name);
  }
  return ATLAS_URL + "#:~:text=" + frag;
}
function openAtlas(c, noteEl) {
  if (noteEl) noteEl.classList.remove("hidden");
  window.open(atlasUrlFor(c), "_blank", "noopener");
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
