---
lead: "A mobile app that turns an Instagram or TikTok cooking reel into a recipe with ingredients, quantities and steps."
role: "Two-person project. I lead product and methodology, and administer the GitHub organization."
period: "Since October 2026"
stack: ["Python", "FastAPI", "yt-dlp", "React Native", "Expo", "Expo Router", "OpenAPI", "TypeScript", "JWT"]
flowTitle: "From reel to recipe"
flow:
  - title: "Link"
    text: "The user shares the reel with the app."
  - title: "Capture"
    text: "A worker downloads the video and its text."
  - title: "Extraction"
    text: "A model pulls out the ingredients, quantities and steps."
  - title: "Recipe"
    text: "The app shows it ready to cook and saves it."
---

## The idea

Many recipes no longer live on blogs but in 30-second videos. Saving them is easy; cooking from them isn't, because you have to keep pausing the video to note down quantities.

## How it is set up

- A monorepo with the API, worker and pipeline in Python (FastAPI), and the app in React Native with Expo.
- An OpenAPI contract is the source of truth: the app's TypeScript types are generated from it, so backend and app never drift apart.
- A written methodology for working with AI agents, and CI from the very first pull request.

## Status

Early stage. The skeleton of the API, worker and pipeline is in place on top of the contract, and the app already runs on Expo. The real extraction model still needs to be connected, and capture still needs testing with real videos.
