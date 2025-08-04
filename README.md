# 🎨 Color Palette Generator

A sleek and interactive color palette generator built with React, Tailwind CSS, and Chroma.js. Instantly generate harmonious color palettes, lock your favorite swatches, export them as CSS variables or JSON, and toggle between light/dark modes effortlessly.

---

## 🚀 Features

- 🎛️ Generate palettes based on harmony modes (Analogous, Complementary, etc.)
- 🎨 Supports multiple color formats: HEX, RGB, and HSL
- 🔐 Lock individual colors to keep them across generations
- 🌗 Light and dark mode preview
- 📦 Export palettes as:
    - CSS variables (with `@media (prefers-color-scheme: dark)` support)
    - JSON file
- 📋 Click a color to copy it to clipboard
- 🔊 Optional sound feedback and copy confirmation message

---

## 🧰 Tech Stack

- **React + TypeScript**
- **Tailwind CSS**
- **Chroma.js**
- **Motion One (animations)**

---

## 🛠 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/color-palette-generator.git

# Navigate into the project directory
cd color-palette-generator

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## 📦 Build

```bash
npm run build
```

---

## ✨ Usage

- Select a **harmony mode** and **format** from the dropdowns.
- Click **“New Palette”** to generate a new set of colors.
- Lock specific colors by clicking the lock icon 🔒.
- Click on a color to **copy** it to the clipboard.
- Use the **export buttons** to download as CSS or JSON.

---

## 🧩 CSS Export Example

```css
:root {
  --color-1: #ffcc00;
  --color-2: #ffaa00;
  --color-3: #ff8800;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-1: #996600;
    --color-2: #774400;
    --color-3: #552200;
  }
}
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── ColorBox.tsx
│   ├── ExportCSS.tsx
│   └── AutoGenerator.tsx
├── hooks/
│   ├── usePalette.ts
│   └── usePaletteHistory.ts
├── types/
├── utils/
│   └── palette.ts
└── App.tsx
```

---

## 📜 License

MIT License © [Your Name]

---

> 💡 Contributions are welcome. Feel free to fork, submit issues, or create pull requests!