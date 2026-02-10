<div align="center">
  <img src="https://img.shields.io/badge/ScriptDeck-Script%20Runner-2563EB?style=for-the-badge&logo=readdotcv&logoColor=white" alt="ScriptDeck">

  <h1>📋 ScriptDeck</h1>
  <p><strong>Configurable step-by-step conversation script runner with response cards</strong></p>
  <p>A fast, keyboard-driven terminal for managing call scripts, rebuttals, session analytics, and checklists — all in the browser, all offline.</p>

  <br>

  ![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?logo=javascript&logoColor=black)
  ![CSS](https://img.shields.io/badge/CSS-Custom%20Properties-1572B6?logo=css3&logoColor=white)
  ![License](https://img.shields.io/badge/License-MIT-green)
</div>

---

## ✨ Features

### 📝 Script Steps
- **8-step conversation flow** — walk through scripted steps sequentially
- **Rich-text editing** — bold, italic, highlights, blockquotes
- **Step tracking** — time spent on each step logged automatically
- **Arrow keys / number keys** to navigate steps

### 🛡️ Response Cards
- **Categorized rebuttals** — Trust, Objection, Value, Pricing, Competitor
- **Expand/collapse** — click to reveal full response text
- **Quick copy** — one-click copy response to clipboard
- **Search & filter** — find the right response instantly
- **Editable** — add, edit, and delete cards in edit mode

### 📊 Session Analytics
- Call duration, steps reached, checklist completion
- **Per-step time tracking** with visual bar chart
- **Session history log** — saved across sessions

### ⏱️ Call Timer
- Auto-starts on first interaction
- Tracks total call time and time per step
- Reset button saves session to history

### ✅ Call Checklist
- Pre-configured checklist items (fully customizable)
- Check off items as you progress through the call

### 🎨 Design
- **Clean blue theme** (light) / **deep navy** (dark)
- **Glassmorphism modals** with backdrop blur
- **Keyboard-first** — arrow keys to navigate, `E` to edit

---

## 🚀 Quick Start

```bash
git clone https://github.com/hatimhtm/ScriptDeck.git
cd ScriptDeck
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Production Build
```bash
npm run build
npm run preview
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `1`–`8` | Jump to script step |
| `→` `↓` | Next step |
| `←` `↑` | Previous step |
| `E` | Toggle edit mode |
| `⌘Z` / `Ctrl+Z` | Undo |
| `⌘⇧Z` / `Ctrl+Shift+Z` | Redo |
| `⌘S` / `Ctrl+S` | Export script |
| `Esc` | Close modals |

---

## 📁 Project Structure

```
ScriptDeck/
├── index.html              # App entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Build config
└── src/
    ├── main.js             # App controller
    ├── state.js            # State manager (localStorage, undo/redo, sessions)
    ├── data.js             # Demo script & rebuttals
    └── styles/
        ├── variables.css   # Design tokens & themes
        ├── layout.css      # Grid layout & modals
        ├── toolbar.css     # Toolbar, step nav, timer
        ├── script.css      # Script card panels
        ├── rebuttals.css   # Rebuttal cards, analytics, history
        └── sidebar.css     # Checklist
```

---

## 🔧 Customization

### Loading Your Own Script
1. Click **Edit Script** to enter edit mode
2. Modify step content, add/remove rebuttals
3. Click **Export** to save as JSON
4. Share with your team — they **Import** the JSON to load it

### Custom Categories
Edit `src/data.js` to add new rebuttal categories and adjust the color palette in `variables.css`.

---

## 📄 License

MIT — free for personal and commercial use.

---

<div align="center">
  <p><sub>Built for anyone who works with scripts — sales, support, onboarding, or training.</sub></p>

  [![Portfolio](https://img.shields.io/badge/Portfolio-hatimelhassak.is--a.dev-2563EB?style=flat-square&logo=safari&logoColor=white)](https://hatimelhassak.is-a.dev)
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-Hatim%20El%20Hassak-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/hatimelhassak)
</div>
