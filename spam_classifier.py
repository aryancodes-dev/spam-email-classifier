"""Spam Email Classifier v20 ADVANCED — Project #05 of the 100+ AI Projects series.
Same logic as the web version (app.js): keyword + rule scoring, logit -> probability.
This is a rule-based classifier for learning, NOT Gmail's ML filter.
Run:  python spam_classifier.py
Type/paste an email, or 'quit' to exit. Or run with a file: python spam_classifier.py email.txt
"""
import math
import re
import sys

SPAM_WORDS = {
    "free": 3, "win": 3, "winner": 4, "won": 3, "prize": 4, "lottery": 5, "cash": 3,
    "money": 2, "million": 4, "urgent": 3, "urgently": 3, "immediately": 2, "claim": 3,
    "click": 2, "offer": 2, "discount": 2, "viagra": 5, "loan": 3, "credit": 2, "debt": 3,
    "bank": 2, "password": 4, "verify": 3, "suspended": 4, "congratulations": 4,
    "selected": 2, "lucky": 3, "guaranteed": 3, "investment": 3, "crypto": 2,
    "bitcoin": 3, "profit": 3, "casino": 4, "betting": 3, "gambling": 3,
}
HAM_WORDS = {
    "meeting": 2, "class": 2, "notes": 2, "homework": 2, "assignment": 2,
    "teacher": 2, "professor": 2, "lecture": 2, "project": 1, "report": 1,
    "schedule": 1, "attached": 1, "please": 1, "thanks": 1, "regards": 1,
}


def classify(text):
    logit = -2.0
    reasons = []

    def add(label, w):
        nonlocal logit
        logit += w
        reasons.append((label, w))

    for word, w in SPAM_WORDS.items():
        if re.search(r"\b" + re.escape(word) + r"\b", text, re.I):
            add(word, w)
    for word, w in HAM_WORDS.items():
        if re.search(r"\b" + word + r"\b", text, re.I):
            add("ham: " + word, -w)
    if re.search(r"https?://\S+", text):
        add("contains a link", 1.5)
    if re.search(r"(bit\.ly|tinyurl|t\.co)/", text, re.I):
        add("shortened link", 2)
    if re.search(r"[$₹]\s?\d+", text):
        add("money amount", 1.5)
    if re.search(r"!{2,}", text):
        add("many exclamation marks", 1)
    if len(re.findall(r"[A-Z]{4,}", text)) >= 2:
        add("many ALL-CAPS words", 1)
    prob = 1 / (1 + math.exp(-logit))
    reasons.sort(key=lambda x: abs(x[1]), reverse=True)
    return prob, prob >= 0.5, reasons[:6]


def main():
    print("Spam Email Classifier v20 ADVANCED — by Aryan Kumar Shah")
    if len(sys.argv) > 1:
        with open(sys.argv[1], encoding="utf-8") as f:
            text = f.read()
        prob, is_spam, reasons = classify(text)
        print(f"{'SPAM' if is_spam else 'NOT SPAM'} — {round(prob*100)}% spam confidence")
        print("Reasons:", reasons)
        return
    while True:
        text = input("\nPaste email (or 'quit'): ")
        if text.strip().lower() == "quit":
            break
        prob, is_spam, reasons = classify(text)
        print(f"{'🚩 SPAM' if is_spam else '✅ NOT SPAM'} — {round(prob*100)}% spam confidence")
        print("Top reasons:", reasons)


if __name__ == "__main__":
    main()
