# 🏏 Cricket 07 — 2026 Squads Mod

[![Game](https://img.shields.io/badge/Play%20At-cricket07.dhaiwat.com-1f8b4c?style=flat-square)](https://cricket07.dhaiwat.com/)
[![Squads](https://img.shields.io/badge/Squads-18%20Nations%20%7C%20360%20Players-blue?style=flat-square)](data/squads-2026.csv)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Purpose](https://img.shields.io/badge/Purpose-For%20Fun%20%2F%20Non--Commercial-orange?style=flat-square)](#disclaimer)

Browser-console roster patch scripts for the web port of **EA Sports Cricket 07** hosted at **[cricket07.dhaiwat.com](https://cricket07.dhaiwat.com/)**.

Replaces all **18 national squads (360 players)** with **2026 international squads**, updating player names, batting hands, bowling styles, and role-matched skills — all directly in your browser's local game storage without re-downloading the game.

---

## 📸 Screenshots

| India | Australia |
| :---: | :---: |
| ![India 2026 Squad](assets/india.png) | ![Australia 2026 Squad](assets/australia.png) |

| South Africa |
| :---: |
| ![South Africa 2026 Squad](assets/south-africa.png) |

---

## 📦 What's Included

| File | Description |
| :--- | :--- |
| [`scripts/squads-2026-real-names.js`](scripts/squads-2026-real-names.js) | Updates all 18 national squads (360 players) with **real 2026 player names**, batting hands, bowling styles, and role-matched skills. |
| [`scripts/squads-2026-ea-aliases.js`](scripts/squads-2026-ea-aliases.js) | Same 2026 squads and stats, except 61 players (Australia, England, India, and Babar Azam) use classic **EA Cricket 07–style parody alias names** (e.g., `S.Smuch`, `J.Hazelnut`, `B.Stonkes`). |
| [`data/squads-2026.csv`](data/squads-2026.csv) | Complete 360-player roster mapping table (original 2006 slot, role, 2026 player, batting hand, bowling style, and skill donor record). |

---

## 🚀 How to Use

1. Open **[https://cricket07.dhaiwat.com/](https://cricket07.dhaiwat.com/)** in Chrome (or any Chromium-based browser).
2. Wait until the game finishes downloading and shows the **home screen** *(do not start the game yet)*.
3. Open the browser **DevTools Console**:
   - **Windows / Linux:** `Ctrl + Shift + J`
   - **macOS:** `Cmd + Option + J`
4. Open either [`scripts/squads-2026-real-names.js`](scripts/squads-2026-real-names.js) or [`scripts/squads-2026-ea-aliases.js`](scripts/squads-2026-ea-aliases.js), copy the **entire file**, paste it into the console, and press **Enter**.
5. Wait for the script to finish patching, then **reload the page** and start the game.

> **Tip:** You can freely switch between the real-names and EA-alias scripts at any time. Every run starts from the original backup automatically saved on your first run.

### ↩️ How to Undo (Restore Original 2006 Roster)

1. Open the script you ran and change line 25 from:
   ```js
   const UNDO = false;
   ```
   to:
   ```js
   const UNDO = true;
   ```
2. Paste it into the DevTools Console on [cricket07.dhaiwat.com](https://cricket07.dhaiwat.com/), press **Enter**, and **reload the page**.

---

## 🌍 National Squads Covered (18 Teams · 360 Players)

`Australia` · `Bangladesh` · `Bermuda` · `Canada` · `England` · `India` · `Ireland` · `Kenya` · `Namibia` · `Netherlands` · `New Zealand` · `Pakistan` · `Scotland` · `South Africa` · `Sri Lanka` · `USA` · `West Indies` · `Zimbabwe`

See [`data/squads-2026.csv`](data/squads-2026.csv) for the full player-by-player breakdown.

---

## ⚙️ How It Works

- The browser build stores game files in Chrome's **Origin Private File System (OPFS)** under `c07game/`.
- The script reads `Data/data.gob`, locates the RefPack-compressed player database (`113964e05e69ab31d264fb8f15c58e5c.cdf`), and saves a backup (`c07-names-backup.bin`) in OPFS before making any changes.
- Each 360-byte player record is patched by row index:
  - **Name** (bytes `0–15`)
  - **Batting hand, bowling arm, bowling style, and spinner flags** (bytes `118`, `128`, `129`)
  - **Skills & attributes** (bytes `96–132`): players placed in role-matching slots retain that slot's original skills to preserve balanced batting orders; mismatched roles copy skills from an appropriate donor record in the original database.
- The patched database is recompressed with RefPack into its existing archive slot so `data.gob` keeps its exact byte size and is never re-downloaded.

---

## ⚠️ Disclaimer

This project is an **unofficial fan-made mod** created **purely for fun, nostalgia, and educational purposes** — **no commercial use** is intended.

- Full credit for the playable browser version goes to **[cricket07.dhaiwat.com](https://cricket07.dhaiwat.com/)**.
- **EA Sports Cricket 07** and all associated trademarks, logos, and original game assets belong to Electronic Arts Inc. and their respective owners.
- This repository contains only community-authored roster scripts and CSV data — no copyrighted game files are hosted here.
