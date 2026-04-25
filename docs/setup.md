# Detailed Setup Guide - SYNC-AgriMap

## Development Environment Setup

### 1. Requirements
- **Node.js**: v18.x or v20.x (Recommended)
- **Editor**: VS Code with ESLint and Prettier plugins.
- **Browser**: Chrome or Firefox with React Developer Tools.

### 2. Initial Installation
Clone and install dependencies:
```bash
git clone https://github.com/revan/SYNC-AgriMap.git
cd SYNC-AgriMap
npm install
```

### 3. Running the Dashboard
Start the Vite development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

## Configuration

### Environment Variables
Create a `.env` file in the root directory:
```bash
VITE_MAP_CENTER=[-7.5666,110.8166]
# Add API keys for future map providers here
```

### Tailwind Customization
The design tokens (colors, fonts) are defined in `tailwind.config.js`. If you need to change the brand colors (e.g., the "Terrace Green"), update the `primary` and `secondary` values in the configuration.

## Deployment

### Production Build
To create an optimized production bundle:
```bash
npm run build
```
The output will be in the `dist/` folder.

### Static Hosting
The project can be hosted on:
- **Vercel**: Simply connect the repo and it will auto-detect Vite.
- **GitHub Pages**: Follow the [Vite deployment guide](https://vitejs.dev/guide/static-deploy.html#github-pages).
