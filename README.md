<div align="center">
   <h1> KeyChecker ⌨️ </h1>

   <img src="https://img.shields.io/badge/html-646CCF?style=for-the-badge" />
   <img src="https://img.shields.io/badge/css-8839EF?style=for-the-badge" />
   <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge" />
   <img src="https://img.shields.io/badge/Node.js-026E00?style=for-the-badge" />
   <img src="https://img.shields.io/badge/Vite-646C9F?style=for-the-badge" />
   <img src="https://img.shields.io/badge/Utility-KeyChecker-BF616A?style=for-the-badge" />
</div>

## 📌 Overview

**KeyChecker** is a minimalist and high-performance key detection application designed to provide instant feedback for every key press. Built with modern web technologies and styled with the elegant

## 🎯 Objectives

- Provide real-time visual feedback for every key pressed.
- Display technical information like `e.code` and `e.keyCode`.

## 🛠 Features

- **Minimalist Interface**: Focuses entirely on the pressed key for maximum clarity.
- **Mobile Friendly**: Redesigned to be a touch-ready, edge-to-edge web application.
- **Technical Insights**: Perfect for developers debugging keyboard events.
- **Lightweight**: Zero-dependency frontend build using **Vite** by `npm create vite@latest`.

## 🎨 Color Palette Reference (Catppuccin Theme)

KeyChecker supports all four Catppuccin flavors, dynamically switchable via the UI.

| Flavor        | Background                                              | Surface                                                 | Accent                                                  | Text                                                    |
| :------------ | :------------------------------------------------------ | :------------------------------------------------------ | :------------------------------------------------------ | :------------------------------------------------------ |
| **Mocha**     | ![#1e1e2e](https://img.shields.io/badge/-1e1e2e-1e1e2e) | ![#313244](https://img.shields.io/badge/-313244-313244) | ![#cba6f7](https://img.shields.io/badge/-cba6f7-cba6f7) | ![#cdd6f4](https://img.shields.io/badge/-cdd6f4-cdd6f4) |
| **Macchiato** | ![#24273a](https://img.shields.io/badge/-24273a-24273a) | ![#363a4f](https://img.shields.io/badge/-363a4f-363a4f) | ![#c6a0f6](https://img.shields.io/badge/-c6a0f6-c6a0f6) | ![#cad3f5](https://img.shields.io/badge/-cad3f5-cad3f5) |
| **Frappé**    | ![#303446](https://img.shields.io/badge/-303446-303446) | ![#414559](https://img.shields.io/badge/-414559-414559) | ![#ca9ee6](https://img.shields.io/badge/-ca9ee6-ca9ee6) | ![#c6d0f5](https://img.shields.io/badge/-c6d0f5-c6d0f5) |
| **Latte**     | ![#eff1f5](https://img.shields.io/badge/-eff1f5-eff1f5) | ![#ccd0da](https://img.shields.io/badge/-ccd0da-ccd0da) | ![#8839ef](https://img.shields.io/badge/-8839ef-8839ef) | ![#4c4f69](https://img.shields.io/badge/-4c4f69-4c4f69) |

## 📂 Project Structure

```text
.
├── public/                     # Static assets
├── results/                    # Demo and screenshots
├── src/
│   ├── style.css               # Design system & Catppuccin themes
│   └── main.js                 # Event listeners & UI logic
├── index.html                  # Main application structure
├── package.json                # Project dependencies & scripts
└── README.md                   # Project documentation
```

## 🚀 Working

1. **Initialization [`main.js`](src/main.js)**  
   The application attaches a global `keydown` listener to the `document` to intercept all keyboard inputs.

2. **Event Capture [`main.js`](src/main.js#L12-L25)**  
   When a key is pressed, the system extracts critical metadata:
   - **[`e.code`](src/main.js#L20)**: Physical key on the keyboard.
   - **[`e.keyCode`](src/main.js#L21)**: System-dependent numeric code.

3. **UI Feedback [`style.css`](src/style.css)**  
   The interface triggers a "flash" animation and updates the central display with the captured key name and codes.

## ⚙️ Installation & Usage

### 1 Clone the repository

[![Git](https://img.shields.io/badge/Git-F05032?style=plastic)](https://git-scm.com/downloads)
[![Project](https://img.shields.io/badge/Project-Repository-blue?style=plastic)](https://github.com/akshatjasrotia85/keychecker)

```bash
git clone https://github.com/akshatjasrotia85/keychecker.git
cd keychecker
```

### 2 Install dependencies

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=plastic)](https://nodejs.org/)

```bash
npm install
```

> use `npm install <package_name>` to add a package to your project

### 3 Run the App

```bash
npm run dev
# or
npm start
```

Open your browser and visit: `http://localhost:5173`

## 📽️ Visuals & Results

### 🎨 Theme Previews

<p align="center">
  <img src="results/mocha_ui.png" width="48%" />
  <img src="results/macchiato_ui.png" width="48%" />
  <img src="results/frappe_ui.png" width="48%" />
  <img src="results/latte_ui.png" width="48%" />
</p>

### 🎬 Demo Video

[results/video.mp4](results/video.mp4)

## 🔮 Future Improvements

> Add a full keyboard layout for all the keys and highlight the key that is pressed.

## ☁️ Deployment

[![Vercel](https://img.shields.io/badge/Vercel-000000?style=plastic)](https://vercel.com/)
[![Site](https://img.shields.io/badge/Site-URL-000000?style=plastic)](https://keychecker-taupe.vercel.app/)

1. Push your code to GitHub.
2. Sign in to [Vercel](https://vercel.com/).
3. Click **New Project** and enter your repository URL.
4. Your site is available at the generated `*.vercel.app` URL.

## 👤 Author

[![Email](https://img.shields.io/badge/Email-D14836?style=plastic)](mailto:akshatjasrotia85@gmail.com)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=plastic)](https://youtube.com/@akshatjasrotia85)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=plastic)](https://instagram.com/akshatjasrotia85)
[![X](https://img.shields.io/badge/X-000000?style=plastic)](https://x.com/akshatj85)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=plastic)](https://linkedin.com/in/akshat-jasrotia-6b4445418)
[![Unstop](https://img.shields.io/badge/Unstop-1C4980?style=plastic)](https://unstop.com/u/skenatwz97640)
[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=plastic)](https://leetcode.com/u/akshatjasrotia85/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=plastic)](https://github.com/akshatjasrotia85)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=plastic)](https://hub.docker.com/u/akshatj85)
[![Portfolio](https://img.shields.io/badge/Portfolio-FF6B35?style=plastic)](https://akshatjasrotia85.github.io/akshatjasrotia85/)
