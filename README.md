# DEV_PORTAL (Matrix Theme)

A customizable, Matrix-themed developer portal built with React, Vite, and Tailwind CSS. This portal serves as a personalized homepage to manage bookmarks, tools, and resources with a cyberpunk aesthetic.

## Features

- 🟢 **Matrix Aesthetic:** Features a classic "Matrix Rain" background, a terminal interface, and a binary clock.
- ⌨️ **Quick Search:** Press `Ctrl+K` (or `Cmd+K`) to focus the search bar and quickly find your bookmarks.
- 📁 **Categorized Bookmarks:** Organizes your links into intuitive categories like Learning, Productivity, Development, Tools, Security, and more.
- ⚡ **Modern Tech Stack:** Bootstrapped with Vite, React (TypeScript), Tailwind CSS, and Lucide React icons.

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/jdfesa/my-portal-dev.git
   ```
2. Navigate to the project directory:
   ```bash
   cd my-portal-dev
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

Start the development server:
```bash
npm run dev
```

Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

## Customization

You can easily customize the portal's content by modifying the data source. Edit the `src/data/bookmarks.tsx` file to add, remove, or organize your own links and categories.

## Build for Production

To create a production-ready build:
```bash
npm run build
```
The compiled assets will be available in the `dist/` directory.
