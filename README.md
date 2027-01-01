# ASPAR Debate Practice Web App

A browser-based **Asian Parliamentary (ASPAR) Debate** practice chamber designed for solo training against AI and 2-player pass-and-play rounds. Built as a lightweight, offline-capable Progressive Web App (PWA) hosted on GitHub Pages.

## Key Features
- **Flexible ASPAR Lineups:** Toggle any combination of Government (PM, DPM, GW) and Opposition (LO, DLO, OW) seats, plus optional Reply speeches.
- **Built-In Debate Frameworks:** Structured prep-time note-taking and grading based on **AREL** (Assertion, Reasoning, Evidence, Link Back), **T-B-B-T** rebuttals, and **S-R-P** weighing.
- **Solo vs. AI & 2-Player Modes:** Practice against selectable AI difficulties (High School, College, Professional) with an optional *Hide Subtitles* listening mode, or take turns with a partner on one device.
- **Live Subtitles & Noise-Smart Pause Tracking:** Real-time speech recognition (with Philippine English & debate vocabulary support) that tracks WPM, filler words, and true spoken pauses while ignoring background noise.
- **AI Adjudication:** End-of-round ASPAR ballot (Matter / Method / Manner), fallacy radar, and exportable round reports powered by the Google Gemini API.
- **Offline PWA Support:** Add to your phone's home screen to use timers, bells, note-taking, and 2-player mode completely offline.

## Setup & API Key Security
This app runs 100% client-side with **no backend server** and **no hardcoded API keys**.

1. Open the live GitHub Pages site.
2. Click **API Settings** inside the app.
3. Paste your own free API key from [Google AI Studio](https://aistudio.google.com/).
4. Your key is stored **locally in your browser (`localStorage`)** and is never uploaded to this repository.

*(Note: Timers, note-taking, live browser subtitles, and 2-Player mode work without an API key. AI opponents and AI grading require a Gemini API key.)*

## Tech Stack
- **Frontend:** Vanilla HTML5, CSS3, JavaScript (`index.html`, `style.css`, `app.js`)
- **Offline Support:** Web App Manifest (`manifest.json`) & Service Worker (`sw.js`)
- **AI Engine:** Google Gemini API (Bring Your Own Key)

## License & Copyright
Copyright © 2027 **[Your Name or GitHub Username]**. All Rights Reserved.

This repository is publicly viewable solely for hosting via GitHub Pages. No permission is granted to copy, modify, redistribute, or use this code for commercial or non-commercial projects without explicit written consent from the author. See the `LICENSE` file for details.
