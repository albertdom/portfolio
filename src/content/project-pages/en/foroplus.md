---
lead: "An unofficial Android client for a forum with over a million users, built to make reading and posting from a phone fast and comfortable."
role: "Sole developer: product, code and on-device testing."
period: "2026"
stack: ["Kotlin", "Android", "WebView", "JavaScript", "JUnit", "Robolectric", "Node + jsdom", "GitHub Actions"]
flowTitle: "How it is built"
flow:
  - title: "Invisible WebView"
    text: "Makes the requests with the user's own session, like a regular browser."
  - title: "Extractor"
    text: "A script reads each page's HTML and turns it into JSON."
  - title: "Native UI"
    text: "Kotlin renders threads, profiles, notifications and private messages with native components."
  - title: "Remote config"
    text: "Selectors live in a file on GitHub: if the forum changes, it gets fixed without shipping a new version."
---

## Why

The forum's mobile site is slow and doesn't let you filter users or words. I wanted a native app that used the user's own session and didn't break every time the forum changed its HTML.

## What it does

- Properly filters ignored users and keywords.
- Notifies you of quotes, mentions and private messages.
- Reply, quote, multi-quote, create and edit threads, polls and search.
- Inline videos and images from X, Instagram, TikTok and YouTube.
- Dark mode, subforum tabs and custom emoticons.

## The interesting part: it repairs itself

When the forum changes its HTML, selectors stop finding their elements. ForoPlus keeps a fingerprint of each one and, when a selector fails, finds the most similar candidate (Jaccard similarity) and generates a new, robust selector. It only accepts the repair if the result behaves exactly as before: better not to heal than to heal wrong.

No LLM involved: it is deterministic and testable. It is guarded by an oracle of real pages, a mutation harness and a canary in CI.

## Results

- 500+ users and a Telegram community of 100+ testers who report bugs and suggest features.
- Around 170 passing tests, with CI on GitHub Actions.
- A signed, verifiable APK (GitHub Actions attestation), licensed under GPL-3.0.
- Publishing on Google Play is on hold; the app is distributed through GitHub Releases.

This is the second version. The first one transformed the forum's HTML with jsoup; I rewrote it as a native client to make it faster and easier to maintain.
