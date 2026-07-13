# 🌌 Aura Dashboard

A premium, glassmorphic developer workspace and productivity dashboard. 

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/jamesljm/aura-dashboard)

---

## ✨ Features

- **🕒 Dynamic Live Clock & Greetings**: Real-time digital clock with smart time-of-day greetings ("Good morning", "Good evening", "Working late?").
- **💭 Creator Quotes**: Randomized inspirational quotes from legendary developers, computer scientists, and creators.
- **⏱️ Focus Flow (Pomodoro Timer)**: Sleek focus/break interval timer with visual transitions (violet glow for focus, emerald for break) and audio notifications.
- **📝 Scratchpad (Auto-Save)**: A lightweight notepad for quick thoughts or tasks, auto-saving to local storage with character counting.
- **🐙 GitHub Profile Explorer**: Dynamically fetch and display profile statistics (repos, followers, bio) for any GitHub user.

---

## 🛠️ Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES Modules)
- **Styling**: Vanilla CSS (Custom properties, CSS grid, glassmorphic `backdrop-filter`, premium transitions, keyframe animations)
- **Tooling**: [Vite](https://vite.dev/)

---

## 🚀 Getting Started

### Local Development

1. Clone this repository (if cloned from GitHub):
   ```bash
   git clone https://github.com/jamesljm/aura-dashboard.git
   cd aura-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

### Production Build

To build the static site locally for production:
```bash
npm run build
```
This generates the optimized static files inside the `dist/` directory.

---

## ☁️ Deployment

This project contains a `render.yaml` file that pre-configures a static site hosting instance on Render.

Click the **Deploy to Render** button at the top of this file to instantly spin up your live dashboard, or connect the repository manually on your [Render Dashboard](https://dashboard.render.com).
