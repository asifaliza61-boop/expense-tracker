# Swiss-Minimalist Expense Tracker 💰📊

A premium, highly responsive React Expense Tracker designed with a Swiss-minimalist aesthetic. Taking inspiration from professional typography and layout structures, it uses a high-contrast layout with a warm cream/off-white background, deep black panels, clean Outfit/Helvetica-style typography hierarchy, and a vibrant violet accent color (`#7C4DFF`).

This app includes a complete frontend architecture utilizing Context-based state, custom local caching, fully-validated inputs, responsive routing layouts, and interactive Recharts data visualization.

---

## ✨ Features

- **🔒 Secure-Acting Auth Portal**: Protected route navigation preventing unauthorized browsing. Logs user initials automatically to build dynamic profile avatars and layouts.
- **💼 Centralized State Management**: Driven by React Context API to synchronize data properties across the entire application instantly.
- **⚡ Advanced Memoization**: Computes stats (Balance, Earnings, Expenses, category breakdown, monthly aggregates) using `useMemo` for 60 FPS UI performance.
- **🔄 Local Storage Persistence**: Leverages a custom `useLocalStorage` hook to cache data so logs persist seamlessly across page refreshes.
- **✏️ Fully Validated CRUD Actions**: Add, Search, Filter, Edit (via sleek modal components), and Delete transactions in real-time. Prevents empty names, letters in fields, and negative amounts.
- **📱 Fluid Responsiveness**: Optimized to display a clean grid and fixed navigation sidebar on desktop, transitioning into a bottom navigation menu on mobile screens.
- **📊 Rich Visual Analytics**: Connects Recharts graphing structures to render a category-allocated Donut Chart and a Cash Flow comparisons Bar Chart.

---

## 🛠️ Tech Stack

- **Core**: React 18, Vite
- **Styling**: Vanilla CSS (Modern CSS properties, responsive grids, transitions)
- **Routing**: React Router DOM (HashRouter)
- **Visual Assets**: Lucide React Icons
- **Data Visualizations**: Recharts

---

## 🚀 Getting Started

Follow these steps to run the application locally on your machine:

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch the Development Server
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser to view the application!

### 3. Build for Production
```bash
npm run build
```

---

## 🤖 AI-Assisted Workflows Integrated

This repository is optimized for modern automated GitHub workflows:

- **🐇 PR Reviews**: Integrated with **CodeRabbit.ai** to provide line-by-line code quality checks and automated reviews.
- **🐙 Automated Testing**: Integrated with **Octomind.dev** for AI-powered automated E2E user flow tests running in your CI/CD pipeline.
