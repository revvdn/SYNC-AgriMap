# Architecture Overview - SYNC-AgriMap

## System Overview
SYNC-AgriMap is a React-based web application designed for agricultural GIS (Geographic Information System) visualization. It uses a component-based architecture to manage a dynamic mapping interface, data layers, and analytical insights.

## Core Components

### 1. App Engine (`App.jsx`)
- **State Management**: Orchestrates the global state including `activeLayer` (the current environmental metric being viewed) and `selectedCell` (the specific district the user is analyzing).
- **Layout**: Manages the responsive grid layout, positioning the Sidebar, Map, and TopNavbar.

### 2. Spatial Visualization Layer (`MapContainer.jsx`)
- **Leaflet Integration**: Uses `react-leaflet` to render a high-performance map canvas.
- **GeoJSON Handling**: Processes administrative boundaries and binds them to the interactive UI.
- **Dynamic Styling**: Styles district polygons in real-time based on the selected environmental metric using color ramps (Green/Yellow/Red).

### 3. Navigation & Control (`Sidebar.jsx` & `TopNavbar.jsx`)
- **Layer Control**: Provides radio buttons to switch between Nitrogen, Phosphorus, Potassium, Temperature, and Humidity.
- **Contextual Navigation**: Standard dashboard navigation for switching between Field Maps, Analytics, and Reports.

### 4. Detail View (`PopupCard.jsx`)
- **Contextual Data**: Displays specific numeric values for a selected district.
- **Analysis Logic**: Runs the suitability engine to determine if the area is S1 (Highly Suitable), S2 (Moderately Suitable), or N (Unsuitable).

## Tech Stack Decisions
- **Vite**: Chosen for near-instant HMR (Hot Module Replacement) and optimized build performance.
- **Tailwind CSS**: Used for rapid UI development with a premium, custom design system (tokens for colors like `surface-dim`, `primary-container`, etc.).
- **Leaflet**: Selected over heavier GIS libraries for its simplicity and speed in rendering polygon-based data.
