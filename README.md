# 🛡️ Spam Email Classifier v20 ADVANCED

**Project #05 of the 100+ AI Projects series — by Aryan Kumar Shah**

An advanced spam classifier, built as v20 from the start — never a basic v1.
Paste an email, get Spam / Not Spam with a confidence score and the exact reasons.

## What it can do — v20 advanced
- **Paste any email** (subject + body) and check it in one tap
- **Confidence score 0–100%** with a score bar, not just a yes/no
- **Reasons shown:** top triggering words/rules, e.g. `prize (+4)`, `password (+4)`, `contains a link (+1.5)`, `ham: class (-2)`
- **Spam + ham word lists:** prize, lottery, cash, urgent, claim, password, suspended, phishing phrases vs. class, notes, meeting, project, etc.
- **Rules:** links, shortened links, money amounts ($/₹), many !!!, ALL-CAPS words, long numbers
- **My spam words:** add your own spam words, saved only on your phone, counted extra next time
- **Mark spam / not spam feedback buttons, recent checks, stats** (checked / spam / not spam)
- **Copy result, light/dark theme, beautiful ultimate UI** (red → amber gradient, phone-first)
- **Works offline + as an app (PWA):** cache `spam-v20` with old-cache delete
- **Python version included:** `spam_classifier.py` with the exact same scoring, CLI + file mode

## Honest limit
This is a keyword + rule classifier for learning, not Gmail's machine-learning filter. It is very good on obvious spam/phishing, but a clever new scam written in normal words can slip past it — never click a link or share a password just because a tool says "not spam".

## Try it
**Website:** Open `index.html`, or enable GitHub Pages and open the live link.
**App:** Open the live link in Chrome on your phone → menu → "Add to Home screen".
**Python:**
```bash
python spam_classifier.py
# or: python spam_classifier.py email.txt
```

## Examples that work
- Spam: `CONGRATULATIONS! You have won a FREE prize! Click here now to claim your $1000 cash prize urgently!` → SPAM, 100%
- Phishing: `Your account will be suspended! Verify your password immediately...` → SPAM, 100%
- Normal: `Class notes for tomorrow, please find attached...` → NOT SPAM, 0% spam

## Files (upload exactly like this, all at repo root)
```
index.html
style.css
app.js
spam_classifier.py
favicon.svg
manifest.json
sw.js
README.md
LICENSE
POSTING_KIT.md
```

## Tech stack
HTML, CSS, JavaScript (keyword + rule scoring + PWA + localStorage), Python

## Next project
Project #06: Smart Email Sorter — only after this one, one by one.
