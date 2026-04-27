this my school project btw, dont be serious😁
# SYNC-AgriMap

## Description
**SYNC-AgriMap** is a high-performance, GIS-based agricultural decision support system designed for precision farming in the Surakarta (Solo) region. The application visualizes spatial environmental data across administrative kecamatan boundaries, providing farmers and agronomists with actionable insights into soil health and crop suitability.

By mapping key soil nutrients (Nitrogen, Phosphorus, Potassium) alongside environmental factors like temperature and humidity, SYNC-AgriMap empowers users to make data-driven decisions for sustainable land management.

## Features
- **Interactive Spatial Visualization**: Explore administrative districts (Kecamatan) of Solo with dynamic map layers.
- **Precision Data Layers**: Toggle between Nitrogen (N), Phosphorus (P), Potassium (K), Temperature, and Humidity.
- **Suitability Analysis Engine**: Automatic calculation of land suitability (S1, S2, N) based on multiple environmental variables.
- **Crop Recommendations**: Get specific crop suggestions (e.g., Rice, Corn) tailored to local soil conditions.
- **Responsive Dashboard**: Premium, modern interface designed for both deep analysis and quick status checks.
- **Real-time Stats**: Bottom panel summary providing high-level agricultural metrics for the region.

## Tech Stack
- **Frontend**: React 19 (Modern functional components)
- **Mapping**: Leaflet & React-Leaflet (High-performance spatial rendering)
- **Styling**: Tailwind CSS (Utility-first, responsive design)
- **Build Tool**: Vite (Lightning-fast development and optimized builds)
- **Icons**: Google Material Symbols

## Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps
1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/SYNC-AgriMap.git
   cd SYNC-AgriMap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file based on `.env.example` (if any API keys are added in the future).
   ```bash
   cp .env.example .env
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## Usage
1. **Select a Layer**: Use the left sidebar to choose which environmental factor you want to visualize.
2. **Explore the Map**: Hover over different kecamatan to see data highlights.
3. **Analyze Specific Areas**: Click on a district polygon to open a detailed analysis card.
4. **Review Recommendations**: Check the suitability score and recommended crops in the popup card.

## Project Structure (High Level)
- `src/components/`: Modular UI elements (Map, Sidebar, Navbar, etc.)
- `src/assets/`: Static assets and styling tokens.
- `public/`: Publicly accessible static files.
- `docs/`: Detailed technical documentation.

## Future Improvements
- **Live API Integration**: Connect to real-time IoT sensors or remote sensing APIs.
- **Time-series Analysis**: Historical tracking of soil changes.
- **Export Reports**: Generate PDF/CSV reports for specific districts.
- **User Authentication**: Personalized dashboards for different agricultural stakeholders.

## Contribution
Contributions are welcome! Please feel free to submit a Pull Request.
1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
