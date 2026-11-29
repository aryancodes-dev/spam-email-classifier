// Spam Email Classifier v20 ADVANCED — Project #05.
// Keyword + rule scoring (not a trained ML model — honest limit in the footer).
// Score: logit -> probability, so 0-100% is a confidence, not a guarantee.
// Personal spam words + history live only on this phone.
const SPAM_WORDS = {
  free:3, win:3, winner:4, won:3, prize:4, lottery:5, cash:3, money:2, million:4, billion:4,
  urgent:3, urgently:3, immediately:2, claim:3, click:2, offer:2, discount:2, deal:2,
  viagra:5, loan:3, credit:2, debt:3, bank:2, password:4, verify:3, suspended:4, suspend:4,
  account:1, congratulations:4, congratulation:4, selected:2, lucky:3, guaranteed:3,
  investment:3, crypto:2, bitcoin:3, profit:3, income:3, earn:2, rich:2, fortune:3,
  limited:2, "act now":4, "click here":4, "free money":5, "no cost":3, "risk free":3,
  subscription:2, unsubscribe:1, promotion:2, sale:1, cheap:2, pills:4, pharmacy:3,
  casino:4, betting:3, gambling:3, "make money":4, "work from home":2, "double your":4,
};
const HAM_WORDS = {
  meeting:2, class:2, notes:2, homework:2, assignment:2, teacher:2, professor:2, lecture:2,
  project:1, report:1, schedule:1, tomorrow:1, attached:1, please:1, thanks:1, thank:1,
  regards:1, team:1, update:1, reminder:1, invoice:0, receipt:0, family:1, friend:1,
};
const $ = id => document.getElementById(id);
let customWords = load("spam-custom", []);
let history = load("spam-history", []);
let stats = load("spam-stats", {checked:0, spam:0, ham:0});
let lastResult = null, lastText = "";
function load(k, f){ try { const v = JSON.parse(localStorage.getItem(k)); return v==null?f:v; } catch(e){ return f; } }
function save(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function classify(text){
  const lower = " " + text.toLowerCase() + " ";
  let logit = -2.0; const reasons = [];
  const add = (label, w)=>{ logit += w; reasons.push({label, w}); };
  for (const [word, w] of Object.entries(SPAM_WORDS)) {
    const re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
    if (re.test(text)) add(word, w);
  }
  for (const [word, w] of Object.entries(HAM_WORDS)) {
    if (new RegExp("\\b" + word + "\\b", "i").test(text)) add("ham: " + word, -w);
  }
  for (const w of customWords) {
    if (new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(text)) add("your word: " + w, 4);
  }
  // Rules
  if (/https?:\/\/\S+/.test(text)) add("contains a link", 1.5);
  if (/(bit\.ly|tinyurl|t\.co)\//i.test(text)) add("shortened link", 2);
  if (/[$₹]\s?\d+/.test(text)) add("money amount ($/₹ + number)", 1.5);
  if (/!{2,}/.test(text)) add("many exclamation marks", 1);
  const caps = (text.match(/[A-Z]{4,}/g) || []).length;
  if (caps >= 2) add("many ALL-CAPS words", 1);
  if (/\b\d{10,}\b/.test(text)) add("long number (possible OTP/card style)", 1);
  const prob = 1 / (1 + Math.exp(-logit));
  reasons.sort((a,b)=>Math.abs(b.w)-Math.abs(a.w));
  return {prob, isSpam: prob >= 0.5, reasons: reasons.slice(0, 6), logit};
}
function render(){
  $("statsLine").textContent = `Checked: ${stats.checked} • Spam: ${stats.spam} • Not spam: ${stats.ham}`;
  $("customList").textContent = customWords.length ? customWords.join(", ") : "No personal spam words yet.";
  $("historyList").textContent = history.length ? history.slice(-10).reverse().join("  •  ") : "No checks yet.";
}
function doClassify(){
  const text = $("emailInput").value.trim();
  if (!text) { $("result").textContent = "Paste an email first."; return; }
  lastText = text;
  const r = classify(text); lastResult = r;
  const pct = Math.round(r.prob * 100);
  $("result").textContent = r.isSpam ? `🚩 SPAM — ${pct}% spam confidence` : `✅ NOT SPAM — ${pct}% spam confidence (${100-pct}% clean)`;
  $("result").className = "result " + (r.isSpam ? "spam" : "ham");
  $("scoreBar").style.width = pct + "%";
  $("scoreBar").className = "bar " + (r.isSpam ? "spam" : "ham");
  $("scoreText").textContent = r.isSpam ? "Do not click links or share passwords from this email." : "Looks clean by keywords — still be careful with unknown links.";
  $("reasons").innerHTML = "";
  if (r.reasons.length) {
    const h = document.createElement("p"); h.textContent = "Top reasons:"; $("reasons").appendChild(h);
    r.reasons.forEach(x=>{
      const p = document.createElement("p"); p.textContent = `${x.label} (${x.w>0?"+":""}${x.w})`; $("reasons").appendChild(p);
    });
  }
  stats.checked++; if (r.isSpam) stats.spam++; else stats.ham++;
  save("spam-stats", stats);
  history.push((r.isSpam ? "SPAM" : "NOT SPAM") + " " + pct + "% — " + text.slice(0, 60));
  save("spam-history", history); render();
}
$("classifyBtn").addEventListener("click", doClassify);
$("clearBtn").addEventListener("click", ()=>{ $("emailInput").value=""; $("result").textContent="Result will appear here."; $("result").className="result"; $("scoreBar").style.width="0%"; $("scoreText").textContent=""; $("reasons").innerHTML=""; });
$("copyBtn").addEventListener("click", async ()=>{ const t=$("result").textContent + "\n" + $("scoreText").textContent; try { await navigator.clipboard.writeText(t); } catch(e){} });
$("markSpamBtn").addEventListener("click", ()=>{ if (lastText) { alert("Noted — this email is spam. Add its main spam word to 'My spam words' below to catch similar emails next time."); } });
$("markHamBtn").addEventListener("click", ()=>{ if (lastText) { alert("Noted — this email is not spam. If it was flagged wrongly, check the reasons above — usually a spam word was used in a normal context."); } });
$("addCustomBtn").addEventListener("click", ()=>{
  const w = $("customInput").value.trim().toLowerCase();
  if (!w) return;
  if (!customWords.includes(w)) { customWords.push(w); save("spam-custom", customWords); }
  $("customInput").value=""; render();
});
document.querySelectorAll("[data-example]").forEach(b=>b.addEventListener("click", ()=>{ $("emailInput").value=b.dataset.example; doClassify(); }));
let theme = load("spam-theme", "dark");
function applyTheme(){ document.body.classList.toggle("light", theme==="light"); $("themeBtn").textContent = theme==="light" ? "☀️" : "🌙"; }
$("themeBtn").addEventListener("click", ()=>{ theme = theme==="light" ? "dark" : "light"; save("spam-theme", theme); applyTheme(); });
applyTheme(); render();
