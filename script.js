"use strict";
const $ = (id) => document.getElementById(id);
const KEY = "emotionRecords",
  VAULT = "emoAuraVault";
const screens = [
  "inputScreen",
  "recordDisplay",
  "historySection",
  "insights",
  "care",
  "support",
  "settings",
  "locked",
];
let records = [],
  vaultKey = null,
  vaultSalt = null,
  locked = false,
  blocked = false,
  busy = false;
let lang = localStorage.getItem("emoAuraLanguage") || "en";
if (!["en", "ja", "my"].includes(lang)) lang = "en";
const translations = {
  Home: ["ホーム", "ပင်မ"],
  History: ["履歴", "မှတ်တမ်း"],
  Insights: ["分析", "သုံးသပ်ချက်"],
  Care: ["セルフケア", "ကိုယ်တိုင်ဂရုစိုက်မှု"],
  Settings: ["設定", "ဆက်တင်"],
  Unlock: ["ロック解除", "ဖွင့်ရန်"],
  Password: ["パスワード", "စကားဝှက်"],
  "Filter by date": ["日付で検索", "ရက်စွဲဖြင့်ရှာရန်"],
  "Clear filter": ["検索解除", "ရှာဖွေမှုရှင်းရန်"],
  "Last 7 days": ["過去7日間", "ပြီးခဲ့သော ၇ ရက်"],
  "Emotion changes": ["感情の変化", "ခံစားချက်ပြောင်းလဲမှု"],
  "Not a diagnosis": [
    "医療診断ではありません",
    "ဆေးဘက်ဆိုင်ရာ ရောဂါသတ်မှတ်ချက်မဟုတ်ပါ",
  ],
  "Support resources": ["相談窓口", "အကူအညီရယူရန်"],
  "Self-care chat": ["セルフケア対話", "ကိုယ်တိုင်ဂရုစိုက်မှု စကားပြောခန်း"],
  "Chat disclaimer": [
    "自動応答です。専門家との相談ではありません。",
    "အလိုအလျောက် စာပြန်စနစ်သာဖြစ်ပြီး ပညာရှင်နှင့် ဆွေးနွေးခြင်းမဟုတ်ပါ။",
  ],
  "Choose a topic": ["話題を選ぶ", "အကြောင်းအရာရွေးပါ"],
  Stress: ["ストレス", "စိတ်ဖိစီးမှု"],
  Sadness: ["悲しみ", "ဝမ်းနည်းမှု"],
  Rest: ["休息", "အနားယူမှု"],
  Send: ["送信", "ပို့ရန်"],
  Language: ["言語", "ဘာသာစကား"],
  Reminder: ["リマインダー", "သတိပေးချက်"],
  "Daily time": ["毎日の時刻", "နေ့စဉ်အချိန်"],
  "Set reminder": ["設定する", "သတ်မှတ်ရန်"],
  "Disable reminder": ["無効にする", "ပိတ်ရန်"],
  "Reminder disclaimer": [
    "アプリを開いている間のみ通知します。",
    "App ဖွင့်ထားချိန်တွင်သာ သတိပေးမည်။",
  ],
  Privacy: ["プライバシー", "ကိုယ်ရေးလုံခြုံမှု"],
  "Privacy disclaimer": [
    "暗号化は任意です。パスワードを忘れると復元できません。",
    "ကုဒ်ဝှက်နိုင်ပါသည်။ စကားဝှက်မေ့ပါက ပြန်ယူ၍မရပါ။",
  ],
  "Encrypt records": ["記録を暗号化", "မှတ်တမ်းကုဒ်ဝှက်ရန်"],
  "Lock now": ["ロックする", "လော့ခ်ချရန်"],
  "Export backup": ["バックアップ出力", "အရန်ဖိုင်ထုတ်ရန်"],
  Delete: ["削除", "ဖျက်ရန်"],
  "No records": ["記録がありません", "မှတ်တမ်းမရှိပါ"],
  Save: ["保存", "သိမ်းရန်"],
  Continue: ["次へ", "ဆက်ရန်"],
  "View Emotion History": ["感情履歴を見る", "ခံစားချက်မှတ်တမ်းကြည့်ရန်"],
  "← Back to Home": ["← ホームへ", "← ပင်မသို့"],
  "Emotion History": ["感情履歴", "ခံစားချက်မှတ်တမ်း"],
  "How are you feeling today?": [
    "今日の気分はどうですか？",
    "ဒီနေ့ ဘယ်လိုခံစားရလဲ။",
  ],
  "Take a moment to check in with yourself.": [
    "自分の気持ちに耳を傾けましょう。",
    "ကိုယ့်ခံစားချက်ကို အချိန်ပေးပါ။",
  ],
  "YOUR CURRENT MOOD": ["今の感情", "လက်ရှိခံစားချက်"],
  "WHY DO YOU FEEL THIS WAY?": [
    "なぜそう感じますか？",
    "ဘာကြောင့် ဒီလိုခံစားရတာလဲ။",
  ],
  "Your Emotion Record": ["感情記録", "သင့်ခံစားချက်မှတ်တမ်း"],
  "Reason:": ["理由：", "အကြောင်းရင်း"],
  "Your feeling:": ["感情：", "ခံစားချက်"],
  "A little journey through your feelings.": [
    "感情を振り返りましょう。",
    "ခံစားချက်များကို ပြန်လည်ကြည့်ရှုပါ။",
  ],
  Saved: ["保存しました", "သိမ်းပြီးပါပြီ"],
  "Choose an emotion and enter a reason.": [
    "感情と理由を入力してください。",
    "ခံစားချက်နှင့် အကြောင်းရင်း ထည့်ပါ။",
  ],
  "Delete this record?": [
    "この記録を削除しますか？",
    "ဒီမှတ်တမ်းကို ဖျက်မလား။",
  ],
  "Time for your check-in": [
    "感情を記録する時間です",
    "ခံစားချက်မှတ်တမ်းတင်ချိန်ပါ",
  ],
};
Object.assign(translations, {
  "Breathe gently. Try a short break.": [
    "ゆっくり呼吸し、少し休みましょう。",
    "ဖြည်းဖြည်း အသက်ရှူပြီး ခဏနားပါ။",
  ],
  "Consider talking to someone you trust.": [
    "信頼できる人に話してみましょう。",
    "ယုံကြည်ရသူတစ်ဦးနှင့် စကားပြောကြည့်ပါ။",
  ],
  "Give yourself permission to rest.": [
    "休む時間を取りましょう。",
    "ကိုယ့်ကိုယ်ကို အနားပေးပါ။",
  ],
});
Object.assign(translations, {
  Support: ["相談窓口", "အကူအညီ"],
  "Positive Emotions": ["ポジティブな感情", "အပြုသဘောခံစားချက်များ"],
  "Difficult Emotions": ["つらい感情", "ခက်ခဲသောခံစားချက်များ"],
  "Other Emotions": ["その他の感情", "အခြားခံစားချက်များ"],
  "Write about your feelings...": [
    "気持ちを書いてください…",
    "ခံစားချက်ကို ရေးပါ…",
  ],
  "Your feelings matter. Every single one.": [
    "どんな気持ちも大切です。",
    "ခံစားချက်တိုင်း အရေးပါသည်။",
  ],
  "A Message for You": ["あなたへのメッセージ", "သင့်အတွက် အားပေးစကား"],
  "Advice for You": ["あなたへのアドバイス", "သင့်အတွက် အကြံပြုချက်"],
  "AI-generated response": ["AIによる回答", "AI ရေးသားသောအဖြေ"],
  "Connection or response error": [
    "接続または応答エラー",
    "ချိတ်ဆက်မှု သို့မဟုတ် အဖြေ အမှား",
  ],
  "Operation failed:": ["操作に失敗しました：", "လုပ်ဆောင်မှု မအောင်မြင်ပါ —"],
  "Storage unavailable": ["保存領域を利用できません", "သိမ်းဆည်းမှု မရနိုင်ပါ"],
  "Vault already enabled or storage unavailable": [
    "暗号化済み、または保存領域を利用できません",
    "ကုဒ်ဝှက်ပြီး သို့မဟုတ် သိမ်းဆည်းမှု မရနိုင်ပါ",
  ],
  "Use at least 8 characters": [
    "8文字以上入力してください",
    "အနည်းဆုံး စာလုံး ၈ လုံးထည့်ပါ",
  ],
  "Use HTTPS or localhost": [
    "HTTPSまたはlocalhostを使用してください",
    "HTTPS သို့မဟုတ် localhost သုံးပါ",
  ],
  Encrypted: ["暗号化しました", "ကုဒ်ဝှက်ပြီးပါပြီ"],
  "Enable encryption first": ["先に暗号化してください", "အရင် ကုဒ်ဝှက်ပါ"],
  "Storage data could not be read. Original data preserved.": [
    "記録を読み込めません。元のデータは保持されています。",
    "မှတ်တမ်းဖတ်မရပါ။ မူရင်းဒေတာ မဖျက်ထားပါ။",
  ],
  "Check service hours, languages and fees on the official website.": [
    "受付時間・言語・料金は公式サイトで確認してください。",
    "အချိန်၊ ဘာသာစကားနှင့် စရိတ်ကို တရားဝင်ဝက်ဘ်ဆိုက်တွင် စစ်ပါ။",
  ],
  "Emergency in Japan: call 119 for immediate medical help.": [
    "日本で緊急の医療支援が必要な場合は119へ。",
    "ဂျပန်တွင် အရေးပေါ်ဆေးကုသမှုအတွက် 119 ကို ခေါ်ပါ。",
  ],
  "Professional counseling": [
    "専門カウンセリング",
    "ပညာရှင်နှင့် ဆွေးနွေးခြင်း",
  ],
  "General support": ["一般相談", "အထွေထွေအကူအညီ"],
  "TELL counseling information": [
    "TELL カウンセリング情報",
    "TELL ဆွေးနွေးမှုအချက်အလက်",
  ],
  "Online and in-person counseling information.": [
    "オンライン・対面カウンセリングの案内。",
    "အွန်လိုင်းနှင့် လူကိုယ်တိုင် ဆွေးနွေးမှု အချက်အလက်။",
  ],
  "MHLW mental health support": [
    "厚生労働省 まもろうよ こころ",
    "ဂျပန်ကျန်းမာရေးဝန်ကြီးဌာန စိတ်ကျန်းမာရေးအကူအညီ",
  ],
  "Official directory of phone and chat support.": [
    "電話・SNS相談の公的な案内。",
    "ဖုန်းနှင့် ချတ်အကူအညီ တရားဝင်စာရင်း။",
  ],
  "Online chat support": ["SNS相談", "အွန်လိုင်းချတ် အကူအညီ"],
  "Directory of online support organizations.": [
    "SNS相談団体の一覧。",
    "အွန်လိုင်းအကူအညီအဖွဲ့များစာရင်း။",
  ],
  "Multilingual phone support": [
    "外国語対応の電話相談",
    "ဘာသာစကားစုံ ဖုန်းအကူအညီ",
  ],
  "Includes Yorisoi Hotline foreign-language guidance.": [
    "よりそいホットラインの外国語案内を含みます。",
    "Yorisoi Hotline ဘာသာစကားစုံ လမ်းညွှန်ပါဝင်သည်။",
  ],
  "AI is not therapy. Google free-tier services may use submitted data to improve products. Use fictional or non-sensitive reasons only.":
    [
      "AIは治療ではありません。無料サービスでは送信内容が製品改善に利用される場合があります。架空または機密性のない内容のみ使用してください。",
      "AI သည် ကုထုံးမဟုတ်ပါ။ အခမဲ့ဝန်ဆောင်မှုတွင် ပို့သောစာကို ထုတ်ကုန်တိုးတက်ရေးအတွက် သုံးနိုင်သည်။ စိတ်ကူးယဉ် သို့မဟုတ် မလျှို့ဝှက်သောစာသာ သုံးပါ။",
    ],
  "I agree to send this emotion and reason to Google Gemini.": [
    "感情と理由をGoogle Geminiに送信することに同意します。",
    "ခံစားချက်နှင့် အကြောင်းရင်းကို Google Gemini သို့ ပို့ရန် သဘောတူပါသည်။",
  ],
  "Chat disclaimer": [
    "自動応答です。専門家との相談ではありません。",
    "အလိုအလျောက် စာပြန်စနစ်သာဖြစ်ပြီး ပညာရှင်နှင့် ဆွေးနွေးခြင်းမဟုတ်ပါ。",
  ],
});
const t = (s) =>
  lang === "en" ? s : translations[s]?.[lang === "ja" ? 0 : 1] || s;
let noticeKey = "";
const notify = (s) => {
  noticeKey = s;
  $("notice").textContent = t(s);
};
const moodNames = {
  happy: ["嬉しい", "ပျော်ရွှင်"],
  excited: ["わくわく", "စိတ်လှုပ်ရှား"],
  loved: ["愛されている", "ချစ်ခင်ခံရ"],
  grateful: ["感謝", "ကျေးဇူးတင်"],
  relieved: ["安心", "စိတ်သက်သာ"],
  confident: ["自信", "ယုံကြည်မှု"],
  hopeful: ["希望", "မျှော်လင့်"],
  sad: ["悲しい", "ဝမ်းနည်း"],
  angry: ["怒り", "ဒေါသ"],
  anxious: ["不安", "စိုးရိမ်"],
  lonely: ["孤独", "အထီးကျန်"],
  disappointed: ["失望", "စိတ်ပျက်"],
  frustrated: ["苛立ち", "စိတ်ရှုပ်"],
  guilty: ["罪悪感", "အပြစ်ရှိသလို"],
  embarrassed: ["恥ずかしい", "ရှက်"],
  scared: ["怖い", "ကြောက်"],
  overwhelmed: ["圧倒される", "မနိုင်မနင်း"],
  calm: ["穏やか", "ငြိမ်သက်"],
  tired: ["疲れた", "ပင်ပန်း"],
  confused: ["混乱", "ရှုပ်ထွေး"],
  bored: ["退屈", "ပျင်း"],
};
const moodLabel = (s) =>
  lang === "en" ? s : moodNames[s]?.[lang === "ja" ? 0 : 1] || s;
for (const el of document.querySelectorAll(
  "h1,h2,.subtitle,.history-subtitle,label,button,strong",
)) {
  const text = el.textContent.trim();
  if (translations[text] && !el.dataset.t && el.children.length === 0)
    el.dataset.t = text;
}
const groupKeys = Array.from(
  $("emotion").querySelectorAll("optgroup"),
  (g) => g.label,
);
function applyLanguage() {
  document.title = "EmoAura";
  $("nav").setAttribute("aria-label", t("Home"));
  $("notice").textContent = t(noticeKey);
  document
    .querySelectorAll("[data-placeholder]")
    .forEach((el) => (el.placeholder = t(el.dataset.placeholder)));
  $("emotion")
    .querySelectorAll("optgroup")
    .forEach((g, i) => (g.label = t(groupKeys[i])));
  if ($("savedEmotion").dataset.mood)
    $("savedEmotion").textContent = moodLabel($("savedEmotion").dataset.mood);
  $("chatLog").replaceChildren();
  document.documentElement.lang = lang;
  $("language").value = lang;
  document.querySelectorAll("[data-t]").forEach((el) => {
    if (el.children.length === 0) el.textContent = t(el.dataset.t);
  });
  for (const opt of $("emotion").options) {
    opt.textContent = opt.value
      ? moodLabel(opt.value)
      : { en: "Select your emotion", ja: "感情を選択", my: "ခံစားချက်ရွေးပါ" }[
          lang
        ];
  }
  if (!locked) {
    renderHistory();
    renderInsights();
  }
}
function showScreen(id) {
  if (locked) id = "locked";
  for (const s of screens) $(s).hidden = s !== id;
  $("nav").hidden = locked;
  if (id === "care") updateAIMoods();
  else if (id === "locked") {
    selectedMood = "";
    clearAICare();
  } else invalidateCare();
  if (id === "historySection") renderHistory();
  if (id === "insights") renderInsights();
  window.scrollTo(0, 0);
}
function localDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function normalizeDate(s) {
  const m = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(s);
  if (!m) throw Error("Invalid date");
  return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
}
function validate(data) {
  if (!Array.isArray(data)) throw Error("Invalid records");
  return data.map((r) => {
    if (
      !r ||
      typeof r.emotion !== "string" ||
      typeof r.reason !== "string" ||
      typeof r.time !== "string"
    )
      throw Error("Invalid record");
    return { ...r, date: normalizeDate(r.date) };
  });
}
function resetForm() {
  $("emotion").value = "";
  $("reason").value = "";
  $("message").textContent = "";
  $("continueBtn").disabled = true;
  $("reasonForm").hidden = true;
}
const bytesTo64 = (b) =>
  btoa(Array.from(b, (x) => String.fromCharCode(x)).join(""));
const from64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function derive(password, salt) {
  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}
async function encrypted(data, key, salt) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(data)),
  );
  return JSON.stringify({
    version: 1,
    salt: bytesTo64(salt),
    iv: bytesTo64(iv),
    cipher: bytesTo64(new Uint8Array(cipher)),
  });
}
async function persist(next) {
  if (blocked || locked) throw Error("Storage unavailable");
  if (vaultKey)
    localStorage.setItem(VAULT, await encrypted(next, vaultKey, vaultSalt));
  else localStorage.setItem(KEY, JSON.stringify(next));
  records = next;
}
async function transaction(fn) {
  if (busy) return;
  busy = true;
  try {
    await fn();
  } catch (e) {
    notify(translations[e.message] ? e.message : "Operation failed:");
  } finally {
    busy = false;
  }
}
try {
  if (localStorage.getItem(VAULT)) {
    locked = true;
  } else records = validate(JSON.parse(localStorage.getItem(KEY) || "[]"));
} catch (e) {
  blocked = true;
  notify("Storage data could not be read. Original data preserved.");
}
$("emotion").addEventListener("change", () => {
  $("continueBtn").disabled = !$("emotion").value;
  $("reasonForm").hidden = true;
  selectedMood = $("emotion").value;
  invalidateCare();
  updateAIMoods();
});
$("continueBtn").onclick = () => {
  if ($("emotion").value) $("reasonForm").hidden = false;
};
$("saveBtn").onclick = () =>
  transaction(async () => {
    const emotion = $("emotion").value,
      reason = $("reason").value.trim();
    if (!emotion || !reason) {
      notify("Choose an emotion and enter a reason.");
      return;
    }
    const now = new Date();
    const r = {
      emotion,
      reason,
      date: localDate(now),
      time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
      createdAt: now.toISOString(),
    };
    await persist([...records, r]);
    $("savedEmotion").dataset.mood = emotion;
    $("savedEmotion").textContent = moodLabel(emotion);
    $("savedReason").textContent = reason;
    $("savedDate").textContent = r.date;
    $("savedTime").textContent = r.time;
    selectedMood = emotion;
    resetForm();
    $("emotion").value = emotion;
    $("continueBtn").disabled = false;
    showScreen("recordDisplay");
    notify("Saved");
  });
for (const id of ["backBtn", "historyBackBtn"])
  $(id).onclick = () => showScreen("inputScreen");
for (const id of ["viewHistoryBtn", "recordHistoryBtn"])
  $(id).onclick = () => showScreen("historySection");
document
  .querySelectorAll("[data-screen]")
  .forEach((b) => (b.onclick = () => showScreen(b.dataset.screen)));
function element(tag, text, cls) {
  const e = document.createElement(tag);
  e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function renderHistory() {
  const list = $("historyList");
  list.replaceChildren();
  if (locked) return;
  const groups = new Map();
  records.forEach((r, i) => {
    if ($("dateFilter").value && r.date !== $("dateFilter").value) return;
    if (!groups.has(r.date)) groups.set(r.date, []);
    groups.get(r.date).push({ r, i });
  });
  if (!groups.size) list.append(element("p", t("No records"), "empty-history"));
  for (const date of [...groups.keys()].sort().reverse()) {
    list.append(element("h3", date, "history-date"));
    for (const { r, i } of groups.get(date).slice().reverse()) {
      const card = element("article", "", "history-card");
      card.append(
        element("h4", moodLabel(r.emotion) + " · " + r.time, "history-emotion"),
        element("p", r.reason, "history-reason"),
      );
      const del = element("button", t("Delete"));
      del.type = "button";
      del.onclick = () =>
        transaction(async () => {
          if (confirm(t("Delete this record?"))) {
            await persist(records.filter((_, j) => j !== i));
            renderHistory();
          }
        });
      card.append(del);
      list.append(card);
    }
  }
}
$("dateFilter").onchange = renderHistory;
$("clearFilter").onclick = () => {
  $("dateFilter").value = "";
  renderHistory();
};
function renderInsights() {
  const weekly = $("weekly"),
    trend = $("trend");
  weekly.replaceChildren();
  trend.replaceChildren();
  if (locked) return;
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(localDate(d));
  }
  const subset = records.filter((r) => days.includes(r.date));
  weekly.append(element("p", `${subset.length} ${t("History")}`));
  const counts = {};
  subset.forEach((r) => (counts[r.emotion] = (counts[r.emotion] || 0) + 1));
  for (const [m, n] of Object.entries(counts)) {
    const row = element("div", `${moodLabel(m)}: ${n}`);
    const bar = document.createElement("progress");
    bar.max = subset.length;
    bar.value = n;
    row.append(bar);
    weekly.append(row);
  }
  for (const day of days) {
    const row = element("div", day, "trend-row");
    const items = records.filter((r) => r.date === day);
    for (const [m, n] of Object.entries(
      items.reduce((a, r) => ((a[r.emotion] = (a[r.emotion] || 0) + 1), a), {}),
    )) {
      const bar = document.createElement("progress");
      bar.max = Math.max(1, items.length);
      bar.value = n;
      row.append(element("span", `${moodLabel(m)} (${n})`), bar);
    }
    if (!items.length) row.append(element("span", t("No records")));
    trend.append(row);
  }
}
$("language").onchange = () => {
  lang = $("language").value;
  localStorage.setItem("emoAuraLanguage", lang);
  invalidateCare();
  applyLanguage();
  updateAIMoods();
};
$("chatSend").onclick = () => {
  const replies = {
    stress: "Breathe gently. Try a short break.",
    sad: "Consider talking to someone you trust.",
    rest: "Give yourself permission to rest.",
  };
  $("chatLog").append(
    element("p", t($("chatChoice").selectedOptions[0].dataset.t)),
    element("p", t(replies[$("chatChoice").value])),
  );
};
$("reminderTime").value = localStorage.getItem("emoAuraReminder") || "";
$("reminderSave").onclick = () => {
  if ($("reminderTime").value)
    localStorage.setItem("emoAuraReminder", $("reminderTime").value);
};
$("reminderOff").onclick = () => {
  localStorage.removeItem("emoAuraReminder");
  $("reminderTime").value = "";
};
let lastReminder = "";
setInterval(() => {
  const d = new Date(),
    time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  if (
    time === localStorage.getItem("emoAuraReminder") &&
    lastReminder !== localDate(d)
  ) {
    lastReminder = localDate(d);
    notify("Time for your check-in");
  }
}, 10000);
$("enableVault").onclick = () =>
  transaction(async () => {
    if (vaultKey || locked || blocked)
      throw Error("Vault already enabled or storage unavailable");
    const p = $("vaultPassword").value;
    if (p.length < 8) throw Error("Use at least 8 characters");
    if (!crypto.subtle) throw Error("Use HTTPS or localhost");
    const salt = crypto.getRandomValues(new Uint8Array(16)),
      key = await derive(p, salt);
    localStorage.setItem(VAULT, await encrypted(records, key, salt));
    localStorage.removeItem(KEY);
    vaultKey = key;
    vaultSalt = salt;
    $("vaultPassword").value = "";
    notify("Encrypted");
  });
$("lockBtn").onclick = () => {
  if (busy) return;
  if (!vaultKey) {
    notify("Enable encryption first");
    return;
  }
  records = [];
  vaultKey = null;
  vaultSalt = null;
  locked = true;
  resetForm();
  for (const id of [
    "savedEmotion",
    "savedReason",
    "savedDate",
    "savedTime",
    "historyList",
    "weekly",
    "trend",
    "chatLog",
  ])
    $(id).replaceChildren();
  showScreen("locked");
};
$("unlockBtn").onclick = () =>
  transaction(async () => {
    const v = JSON.parse(localStorage.getItem(VAULT));
    const salt = from64(v.salt),
      key = await derive($("unlockPassword").value, salt);
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: from64(v.iv) },
      key,
      from64(v.cipher),
    );
    records = validate(JSON.parse(new TextDecoder().decode(plain)));
    vaultKey = key;
    vaultSalt = salt;
    locked = false;
    $("unlockPassword").value = "";
    showScreen("inputScreen");
  });
$("exportBtn").onclick = () => {
  if (locked) return;
  const data = localStorage.getItem(VAULT) || localStorage.getItem(KEY) || "[]";
  const url = URL.createObjectURL(
    new Blob([data], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "emoaura-backup.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
let aiGeneration = 0,
  aiBusy = false,
  selectedMood = "",
  pendingConsent = null;
initAICare();
applyLanguage();
showScreen(locked ? "locked" : "inputScreen");

// AI self-care: no API key or AI output is stored in the browser.
function initAICare() {
  Object.assign(translations, aiMessages(), {
    "AI Self-care": ["AIセルフケア", "AI ကိုယ်တိုင်ဂရုစိုက်မှု"],
    Chat: ["チャット", "စကားပြောရန်"],
    "Before chatting": ["チャットの前に", "စကားမပြောမီ"],
    "Agree & Continue": ["同意して続ける", "သဘောတူပြီး ဆက်ရန်"],
    Cancel: ["キャンセル", "ပယ်ဖျက်ရန်"],
    "Select an emotion in Home first.": [
      "ホームで感情を選択してください。",
      "ပင်မတွင် ခံစားချက်ကို အရင်ရွေးပါ။",
    ],
    "AI unavailable. Offline suggestion:": [
      "AIを利用できません。オフラインの提案：",
      "AI မရနိုင်ပါ။ Offline အကြံပြုချက် —",
    ],
    "Generating…": ["生成中…", "ရေးသားနေသည်…"],
  });
  $("aiGenerate").onclick = openConsent;
  $("aiCancel").onclick = () => {
    pendingConsent = null;
    $("aiConsentDialog").close();
  };
  $("aiConsentDialog").addEventListener("cancel", () => {
    pendingConsent = null;
  });
  $("aiConsentDialog").addEventListener("close", () => {
    pendingConsent = null;
  });
  $("aiAgree").onclick = () => {
    const snapshot = pendingConsent;
    pendingConsent = null;
    $("aiConsentDialog").close();
    if (snapshot) generateCare(snapshot);
  };
  $("aiReason").addEventListener("input", () => {
    invalidateCare();
    updateAIMoods();
  });
  updateAIMoods();
}
function setAIStatus(text) {
  $("aiStatus").textContent = text;
  $("aiStatus").hidden = !text;
}
function invalidateCare() {
  aiGeneration++;
  pendingConsent = null;
  if ($("aiConsentDialog").open) $("aiConsentDialog").close();
  $("aiResult").replaceChildren();
  setAIStatus("");
}
function updateAIMoods() {
  const emoji = {
    happy: "😊",
    excited: "🤩",
    loved: "🥰",
    grateful: "🙏",
    relieved: "😌",
    confident: "💪",
    hopeful: "🌱",
    sad: "😢",
    angry: "😠",
    anxious: "😟",
    lonely: "😔",
    disappointed: "😞",
    frustrated: "😣",
    guilty: "😔",
    embarrassed: "😳",
    scared: "😨",
    overwhelmed: "😵",
    calm: "😌",
    tired: "😴",
    confused: "😕",
    bored: "😐",
  };
  $("aiMood").textContent = Object.hasOwn(moodNames, selectedMood)
    ? emoji[selectedMood] + " " + moodLabel(selectedMood)
    : t("Select an emotion in Home first.");
  $("aiGenerate").disabled =
    aiBusy ||
    locked ||
    blocked ||
    !Object.hasOwn(moodNames, selectedMood) ||
    !$("aiReason").value.trim();
}
function clearAICare() {
  invalidateCare();
  $("aiReason").value = "";
  updateAIMoods();
}
function openConsent() {
  if ($("aiGenerate").disabled || $("aiConsentDialog").open) return;
  pendingConsent = {
    emotion: selectedMood,
    reason: $("aiReason").value.trim(),
    language: lang,
  };
  $("aiConsentDialog").showModal();
}
function aiMessages() {
  return {
    Ready: ["準備完了", "အသင့်ဖြစ်ပါပြီ"],
    "Test API connection": ["API接続テスト", "API ချိတ်ဆက်မှု စမ်းသပ်ရန်"],
    "Connecting to Gemini": ["Geminiに接続中", "Gemini နှင့် ချိတ်ဆက်နေသည်"],
    Connected: ["接続成功", "ချိတ်ဆက်မှု အောင်မြင်သည်"],
    KEY_MISSING: ["APIキー未設定", "API Key မထည့်ရသေးပါ"],
    KEY_INVALID: ["APIキーが無効です", "API Key မမှန်ပါ"],
    MODEL_INVALID: ["モデルが利用できません", "Model အသုံးမပြုနိုင်ပါ"],
    BAD_REQUEST: ["リクエストが無効です", "Request မမှန်ပါ"],
    PERMISSION: ["アクセス権限を確認してください", "API ခွင့်ပြုချက် စစ်ပါ"],
    FREE_UNAVAILABLE: ["無料枠を利用できません", "Free Tier အသုံးမပြုနိုင်ပါ"],
    QUOTA: ["API利用上限に達しました", "API Quota ပြည့်သွားပါပြီ"],
    LOCAL_LIMIT: [
      "アプリの利用上限に達しました",
      "App Request Limit ပြည့်သွားပါပြီ",
    ],
    UPSTREAM: ["Gemini側のエラー", "Gemini ဘက်မှ Error"],
    TIMEOUT: ["応答がタイムアウトしました", "တုံ့ပြန်ချိန် ကျော်လွန်ပါပြီ"],
    NETWORK: [
      "ネットワーク接続を確認してください",
      "Network ချိတ်ဆက်မှု စစ်ပါ",
    ],
    RESPONSE_INVALID: ["応答形式が無効です", "Response Format မမှန်ပါ"],
    BLOCKED: [
      "応答が安全設定で制限されました",
      "Safety Filter က တုံ့ပြန်ချက်ကို ကန့်သတ်ထားပါသည်",
    ],
    TRUNCATED: ["応答が途中で終了しました", "AI စာသား မပြီးဆုံးပါ"],
    LOCAL_ONLY: [
      "ローカル接続のみ利用できます",
      "Local connection သာ အသုံးပြုနိုင်ပါသည်",
    ],
  };
}
const aiEnglish = {
  KEY_MISSING: "API key missing",
  KEY_INVALID: "Invalid API key",
  MODEL_INVALID: "Model unavailable",
  BAD_REQUEST: "Invalid API request",
  PERMISSION: "Permission denied; check project access",
  FREE_UNAVAILABLE: "Free tier unavailable for this project",
  QUOTA: "Gemini quota exceeded",
  LOCAL_LIMIT: "Local request limit reached",
  UPSTREAM: "Gemini temporarily unavailable; try again later",
  TIMEOUT: "Request timed out",
  NETWORK: "Network or backend connection failed",
  RESPONSE_INVALID: "Invalid AI response",
  BLOCKED: "Response blocked by safety settings",
  TRUNCATED: "Response truncated",
  LOCAL_ONLY: "Local connections only",
};
function aiError(e) {
  const code = e.code || (e.name === "TimeoutError" ? "TIMEOUT" : "NETWORK");
  return (
    (lang === "en"
      ? aiEnglish[code] || aiEnglish.NETWORK
      : t(aiEnglish[code] ? code : "NETWORK")) +
    (e.status ? " (HTTP " + e.status + ")" : "")
  );
}
async function aiRequest(route, body) {
  const base =
    location.port === "5500" &&
    ["localhost", "127.0.0.1"].includes(location.hostname)
      ? "http://" + location.hostname + ":3000"
      : "";
  const res = await fetch(base + "/api/" + route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(70000),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data)
    throw Object.assign(Error("API error"), {
      code: data?.code || "RESPONSE_INVALID",
      status: data?.upstreamStatus || res.status,
    });
  return data;
}
function aiSetBusy(value) {
  aiBusy = value;
  updateAIMoods();
}
async function generateCare(snapshot) {
  if (
    aiBusy ||
    locked ||
    blocked ||
    snapshot.emotion !== selectedMood ||
    snapshot.reason !== $("aiReason").value.trim() ||
    snapshot.language !== lang
  )
    return;
  const generation = ++aiGeneration;
  aiSetBusy(true);
  $("aiResult").replaceChildren();
  setAIStatus(t("Generating…"));
  try {
    const data = await aiRequest("self-care", { ...snapshot, consent: true });
    if (generation !== aiGeneration || locked) return;
    const card = element("div", "", "ai-response");
    for (const [key, label] of Object.entries({
      message: "A Message for You",
      advice: "Advice for You",
    })) {
      if (typeof data[key] !== "string" || !data[key].trim())
        throw Object.assign(Error(), { code: "RESPONSE_INVALID" });
      card.append(element("h4", t(label)), element("p", data[key]));
    }
    $("aiResult").append(card);
    setAIStatus(t("AI-generated response"));
  } catch (e) {
    if (generation !== aiGeneration || locked) return;
    setAIStatus(aiError(e) + " — " + t("AI unavailable. Offline suggestion:"));
    $("aiResult").append(
      element("p", t("Consider talking to someone you trust.")),
    );
  } finally {
    aiSetBusy(false);
  }
}
