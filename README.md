<div align="center">

# 🛡️✨ Spam Email Classifier — v20 ADVANCED ✨🛡️

### *Spam or Not Spam? Score + Reasons. Check First.*

![Spam Classifier](https://img.shields.io/badge/🛡️_Spam_Classifier-v20-0B1220?style=for-the-badge)
![Project 05](https://img.shields.io/badge/100+_AI_Projects-Project_#05-0B1220?style=for-the-badge)
![No API Key](https://img.shields.io/badge/No_API_Key-✅-16A67A?style=for-the-badge)
![Works Offline](https://img.shields.io/badge/Works_Offline-✅-16A67A?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Paste any email. Get a Spam Score + the exact reasons why — in seconds.**

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-aryancodes--dev.github.io-16A67A?style=for-the-badge)](https://aryancodes-dev.github.io/spam-email-classifier/)
[![GitHub](https://img.shields.io/badge/GitHub-aryancodes--dev-181717?style=for-the-badge&logo=github)](https://github.com/aryancodes-dev/spam-email-classifier)
[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-aryancodes--dev.github.io-0B1220?style=for-the-badge)](https://aryancodes-dev.github.io/)

</div>

---

## 📑 Table of Contents

- [✨ What is Spam Email Classifier?](#-what-is-spam-email-classifier)
- [🎯 What v20 Does](#-what-v20-does)
- [🚀 How to Use](#-how-to-use)
- [🧪 Try the Examples](#-try-the-examples)
- [📊 How the Score Works](#-how-the-score-works)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🔒 Privacy & Honest Limits](#-privacy--honest-limits)
- [🤝 Contributing](#-contributing)
- [💜 Credits](#-credits)

---

## ✨ What is Spam Email Classifier?

<div align="center">

| 🛡️ | 📊 | 💡 | 🔒 |
|:---:|:---:|:---:|:---:|
| **Spam / Not Spam** | **Score 0–100** | **Reasons Why** | **100% Private** |

</div>

**Spam Email Classifier v20 is an advanced spam detector — built as v20 from the start, never a basic v1.**

Paste any email and it tells you, honestly:

```
📧 "Congratulations! You have won $1,000,000! Click here now to claim!"
   →  🛡️ SPAM — Score 92/100
   →  Reasons: "won $1,000,000" (prize lure) • "Click here now" (urgency)
      • unknown sender • ALL CAPS + exclamation marks
```

> **No API key. No server. Works offline. Your emails never leave your phone.** 💚

---

## 🎯 What v20 Does

<div align="center">

| Feature | What it does |
|:---|:---|
| 📧 **Paste any email** | Subject + body — or tap a sample: **Spam / Not Spam** |
| 📊 **Spam Score 0–100** | Big, clear score bar — green (safe) → amber (suspicious) → red (spam) |
| 💡 **Reasons, not just a number** | Every point explained — which words, which tricks, which signals |
| 🔍 **Spam signals detected** | Prize lures, urgency ("act now", "limited time"), free money, suspicious links, unknown sender, ALL CAPS, exclamation spam, misspellings, fake "account suspended" warnings |
| ✅ **Not-Spam signals too** | Real sender, normal language, no links, expected content — lowers the score |
| 📋 **Copy result** | One tap — copy the verdict + score + reasons |
| 📜 **History** | Your past checks, saved only on your phone |
| 📱 **PWA** | Installable app — works offline, feels like a real app |
| 🐍 **Python version** | The same v20 logic, in Python — for the terminal |

</div>

---

## 🚀 How to Use

| Step | What to do |
|:---:|---|
| **1** | 🌐 Open the [live demo](https://aryancodes-dev.github.io/spam-email-classifier/) |
| **2** | 📧 **Paste an email** — subject + body, or tap a sample |
| **3** | ✨ Read the **verdict** — SPAM / NOT SPAM + score bar |
| **4** | 💡 Read the **reasons** — exactly why it scored that way |
| **5** | 📋 Tap **Copy result** — share it, or save it |

### Run It Locally

```bash
# Open index.html in any browser, or:
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## 🧪 Try the Examples

| Example | Expected result |
|:---|:---|
| 📧 *"Congratulations! You have won $1,000,000! Click here now to claim your prize before it expires!"* | 🛡️ **SPAM — 90+** |
| 📧 *"Your account will be suspended in 24 hours. Verify now or lose access!"* | 🛡️ **SPAM — 85+** |
| 📧 *"Hi Aryan, your BCA exam timetable is attached. Please check and confirm. — PITM Office"* | ✅ **NOT SPAM — under 20** |
| 📧 *"Team meeting tomorrow at 10 AM in Room 204. Agenda attached."* | ✅ **NOT SPAM — under 10** |

---

## 📊 How the Score Works

<div align="center">

| Score | Verdict | Colour |
|:---:|:---|:---:|
| **0–30** | ✅ **NOT SPAM** | 🟢 Green |
| **31–60** | ⚠️ **SUSPICIOUS** | 🟡 Amber |
| **61–100** | 🛡️ **SPAM** | 🔴 Red |

</div>

**Every point is earned by a real signal — and shown to you:**

| Signal | Example | Points |
|:---|:---|:---:|
| 💰 Prize / free money lure | "won $1,000,000", "free gift" | +25 |
| ⏰ Urgency / threat | "act now", "account suspended", "24 hours" | +20 |
| 🔗 Suspicious link / short link | bit.ly, "click here to claim" | +15 |
| 📣 ALL CAPS / exclamation spam | "WIN NOW!!!", "FREE!!!" | +10 |
| 👤 Unknown / mismatched sender | Free email pretending to be a bank | +10 |
| ✍️ Misspellings / bad grammar | "verifi your acount" | +5 |

> The score is a **rule-based estimate, not a guarantee**. A real spam filter (Gmail, Outlook) uses far more data. This app teaches you **how spam works** — always check the real sender before clicking anything.

---

## 🛠️ Tech Stack

<div align="center">

| Layer | Technology |
|:---:|:---|
| 🌐 **Web** | HTML5, CSS3, JavaScript |
| 📱 **PWA** | Manifest (`manifest.json`) + Service Worker (`sw.js`) |
| 🐍 **Python** | Same v20 scoring logic, in Python |
| 🔒 **Privacy** | 100% local — no API, no server, no upload |
| 🌐 **Hosting** | GitHub Pages |

</div>

---

## 📁 Project Structure

```
🛡️ spam-email-classifier/
│
├── 🏠 index.html            # Main site — paste email, see score + reasons
├── 🎨 style.css             # All styling — score bar, verdict cards
├── ⚙️ app.js                # All logic — v20 scoring + reasons engine
├── 🐍 spam_classifier.py    # Python version — same v20 logic
├── 📱 manifest.json         # PWA manifest
├── ⚙️ sw.js                 # Service worker (offline + install)
├── 📣 POSTING_KIT.md        # Posting kit for the 100+ AI Projects series
└── 📖 README.md             # You are here ✨
```

> ⚠️ **Repo fix:** if you still see a `translator.py` file in this repo, **delete it** — it belongs to Project #04 (Translator), not to this project. This repo must contain only the spam classifier files above.

---

## 🔒 Privacy & Honest Limits

- 🔑 **No API key, no account, no server** — everything runs on your device
- 📵 **Works offline** — scoring needs no internet
- 🖥️ **Your emails never leave your phone** — nothing is uploaded anywhere

> **Honest limit:** this is a **rule-based classifier** — it scores the words and patterns in the email you paste. It is **not** Gmail's spam filter and it cannot see the real sender's domain, SPF/DKIM, or link destinations the way a real mail server can. Use it to **learn and check first** — never click a link in a suspicious email, even if this app says "Not Spam".

---

## 🤝 Contributing

Found a spam trick this classifier misses? A better scoring rule?

> Open an issue with the example email (no personal details) — **real improvements only, no fake features.** 🛡️

---

## 💜 Credits

<div align="center">

### Built with 💜 by

## **[Aryan Kumar Shah](https://github.com/aryancodes-dev)**
### *Aspiring Software Developer*

### Project #05 of the 100+ AI Projects Series

[![GitHub](https://img.shields.io/badge/GitHub-aryancodes--dev-181717?style=for-the-badge&logo=github)](https://github.com/aryancodes-dev)
[![YouTube](https://img.shields.io/badge/YouTube-@aryancodes__dev-FF0000?style=for-the-badge&logo=youtube)](https://www.youtube.com/@aryancodes_dev)
[![Portfolio](https://img.shields.io/badge/Portfolio-aryancodes--dev.github.io-0B1220?style=for-the-badge)](https://aryancodes-dev.github.io/)

📧 **Email:** arynkmrshh@gmail.com

---

🛡️ *Check first. Click later.* ✨

**⭐ If this saved you from a scam email, star this repo! ⭐**

</div>
