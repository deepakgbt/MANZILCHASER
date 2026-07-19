# ManzilChaser Job Portal 🚀

ManzilChaser is a premium, fully responsive React.js job portal template built from scratch. It features a modern light/dark mode switcher, smooth micro-interactions, clean cards, and responsive CSS grids tailored for various screens.

---

## 🛠️ Tech Stack

- **Framework**: React.js (Vite setup)
- **Styling**: Pure CSS3 (Vanilla custom properties & transitions)
- **Icons**: Lucide React
- **Asset Formats**: SVG & optimized PNGs

---

## 📁 Project Structure

```
MANZILCHASER/
├── src/
│   ├── assets/               # Reorganized asset directories
│   │   ├── images/
│   │   │   ├── hero/         # Hero images (hero.png)
│   │   │   ├── jobs/
│   │   │   ├── backgrounds/
│   │   │   └── avatars/      # User avatar images
│   │   ├── icons/
│   │   │   ├── ui/           # UI system vectors (search.svg)
│   │   │   └── navbar/
│   │   └── logos/            # Partner/Brand logos (google.png)
│   │
│   ├── components/           # Component modular architecture
│   │   ├── Navbar/           # Responsive Navbar & Dark Mode Toggle
│   │   ├── Hero/             # Hero banner & absolute overlay card
│   │   ├── Search/           # Dual-filter search input bar
│   │   ├── Categories/       # Popular job category grid
│   │   ├── Jobs/             # CSS Grid layout job card listings
│   │   └── Footer/           # Responsive multi-column Footer
│   │
│   ├── styles/               # Styling entry points
│   │   ├── App.css           # Global layout wrapping
│   │   └── index.css         # Theme tokens, font variables, and CSS resets
│   │
│   ├── App.jsx               # Theme state management & page structure
│   └── main.jsx              # React mounting file
│
├── index.html
├── vite.config.js
└── package.json
```

---

## 💻 Setup & Run Instructions

Follow these steps to get the development environment running locally:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### 2. Install Dependencies
Open a terminal in the project directory and install the required npm packages:
```bash
npm install
```

### 3. Run Development Server
Start the local development server:
```bash
npm run dev
```
Once started, the application will be hosted at:
👉 **[http://localhost:5173/](http://localhost:5173/)**

### 4. Create Production Build
To bundle the project for production, compile the build artifact using:
```bash
npm run build
```
This generates optimized static files inside the `dist/` directory.

### 5. Preview Production Build
Preview the production build locally:
```bash
npm run preview
```

---

## 📱 Responsive Layout Features

- **Navbar**: Automatically collapses into a touch-friendly hamburger menu drawer on mobile/tablet screens.
- **Hero Graphics**: Positions a floating jobs card next to the character illustration. The card shifts to a stacked flow under the character illustration on screen widths of `992px` and below (such as portrait tablets like the iPad Mini) to prevent overlapping and clipping.
- **Search Bar**: Transitions from a horizontal inline input group on laptops to vertically stacked blocks on mobile devices for improved touch accessibility.
- **Jobs Section**: Implements a CSS Grid container spanning:
  - **Desktop (1024px+)**: 3 equal-width columns.
  - **Tablet (768px - 1023px)**: 2 equal-width columns.
  - **Mobile (320px - 767px)**: 1 full-width column.
