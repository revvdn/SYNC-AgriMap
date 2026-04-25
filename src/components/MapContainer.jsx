/**
 * @file MapContainer.jsx
 * @description Core mapping component using React-Leaflet.
 * Renders GeoJSON layers for Solo districts and handles spatial interactions.
 */

import React, { useEffect, useRef } from 'react';
import { MapContainer as LeafletMap, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

/**
 * Approximate center coordinates for Surakarta (Solo), Indonesia.
 * @constant {number[]}
 */
const center = [-7.5666, 110.8166];

/**
 * Mock GeoJSON data representing 5 Kecamatan (Districts) in Solo.
 * In production, this should be fetched from a GIS server or static JSON file.
 * @constant {Object}
 */
const soloGeoJSON = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: { name: "Banjarsari", nitrogen: 85, phosphorus: 40, potassium: 250, temperature: 27, humidity: 80 },
      geometry: { type: "Polygon", coordinates: [[[110.80, -7.53], [110.84, -7.53], [110.84, -7.56], [110.80, -7.56], [110.80, -7.53]]] }
    },
    {
      type: "Feature",
      properties: { name: "Jebres", nitrogen: 60, phosphorus: 20, potassium: 150, temperature: 28, humidity: 75 },
      geometry: { type: "Polygon", coordinates: [[[110.84, -7.53], [110.87, -7.53], [110.87, -7.58], [110.84, -7.58], [110.84, -7.53]]] }
    },
    {
      type: "Feature",
      properties: { name: "Laweyan", nitrogen: 30, phosphorus: 10, potassium: 80, temperature: 29, humidity: 60 },
      geometry: { type: "Polygon", coordinates: [[[110.77, -7.56], [110.80, -7.56], [110.80, -7.58], [110.77, -7.58], [110.77, -7.56]]] }
    },
    {
      type: "Feature",
      properties: { name: "Serengan", nitrogen: 50, phosphorus: 25, potassium: 120, temperature: 28, humidity: 70 },
      geometry: { type: "Polygon", coordinates: [[[110.80, -7.56], [110.82, -7.56], [110.82, -7.59], [110.80, -7.59], [110.80, -7.56]]] }
    },
    {
      type: "Feature",
      properties: { name: "Pasar Kliwon", nitrogen: 90, phosphorus: 45, potassium: 280, temperature: 26, humidity: 85 },
      geometry: { type: "Polygon", coordinates: [[[110.82, -7.56], [110.84, -7.56], [110.84, -7.59], [110.82, -7.59], [110.82, -7.56]]] }
    }
  ]
};

/**
 * Calculates agricultural suitability and crop recommendations based on district data.
 * 
 * @param {Object} data - The environmental properties of a district.
 * @returns {Object} An object containing 'suitability' (string) and 'recommendation' (string).
 */
const calculateSuitability = (data) => {
  // Weighted score calculation
  const score = (0.25 * data.nitrogen) + (0.25 * data.phosphorus) + (0.25 * data.potassium) + (0.15 * data.temperature) + (0.10 * data.humidity);
  
  let suitability = 'N (Unsuitable)';
  if (score >= 80) suitability = 'S1 (Highly Suitable)';
  else if (score >= 50) suitability = 'S2 (Moderately Suitable)';
  
  let recommendation = 'Fallow';
  if (suitability.includes('S1')) recommendation = 'Rice';
  else if (suitability.includes('S2')) recommendation = 'Corn';

  return { suitability, recommendation };
};

/**
 * Determines the map polygon color based on the value of the active data layer.
 * 
 * @param {number} value - The numeric value of the attribute.
 * @param {string} layer - The name of the active layer (e.g., 'nitrogen').
 * @returns {string} Hex color code.
 */
const getColorForLayer = (value, layer) => {
  let ratio = 0;
  if (layer === 'nitrogen') ratio = value / 100;
  else if (layer === 'phosphorus') ratio = value / 50;
  else if (layer === 'potassium') ratio = value / 300;
  else if (layer === 'temperature') ratio = (value - 15) / 25;
  else if (layer === 'humidity') ratio = value / 100;

  if (ratio > 0.66) return '#446e42'; // High - Green
  if (ratio > 0.33) return '#d9a777'; // Medium - Yellow/Orange
  return '#ae4025'; // Low - Red
};

/**
 * Custom map controls component for zoom and location reset.
 * 
 * @returns {JSX.Element}
 */
const MapControls = () => {
  const map = useMap();
  return (
    <div className="absolute top-6 right-6 flex flex-col gap-3 z-[1000]">
      <button 
        onClick={() => map.zoomIn()} 
        className="w-12 h-12 bg-surface-container-highest/80 backdrop-blur-md rounded-full flex items-center justify-center text-on-surface shadow-[0_8px_30px_rgb(56,56,48,0.08)] hover:bg-surface-container transition-colors"
        title="Zoom In"
      >
        <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>add</span>
      </button>
      <button 
        onClick={() => map.zoomOut()} 
        className="w-12 h-12 bg-surface-container-highest/80 backdrop-blur-md rounded-full flex items-center justify-center text-on-surface shadow-[0_8px_30px_rgb(56,56,48,0.08)] hover:bg-surface-container transition-colors"
        title="Zoom Out"
      >
        <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>remove</span>
      </button>
      <button 
        onClick={() => map.setView(center, 12)} 
        className="w-12 h-12 bg-surface-container-highest/80 backdrop-blur-md rounded-full flex items-center justify-center text-on-surface shadow-[0_8px_30px_rgb(56,56,48,0.08)] hover:bg-surface-container transition-colors mt-4"
        title="Reset View"
      >
        <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>my_location</span>
      </button>
    </div>
  );
};

/**
 * GeoJSON layer component that renders district boundaries and handles styling updates.
 * 
 * @param {Object} props
 * @param {string} props.activeLayer - Currently selected data layer.
 * @param {string|null} props.selectedCellId - Name of the currently selected district.
 * @param {function} props.onCellClick - Callback when a district is clicked.
 */
const GeoJSONLayer = ({ activeLayer, selectedCellId, onCellClick }) => {
  const geoJsonRef = useRef(null);

  // Update styles when active layer or selection changes
  useEffect(() => {
    if (geoJsonRef.current) {
      geoJsonRef.current.eachLayer((layer) => {
        const feature = layer.feature;
        const value = feature.properties[activeLayer];
        const color = getColorForLayer(value, activeLayer);
        const isSelected = feature.properties.name === selectedCellId;
        
        layer.setStyle({
          color: isSelected ? '#ffffff' : color,
          fillColor: color,
          fillOpacity: 0.5,
          weight: isSelected ? 3 : 1
        });
      });
    }
  }, [activeLayer, selectedCellId]);

  return (
    <GeoJSON
      ref={geoJsonRef}
      data={soloGeoJSON}
      onEachFeature={(feature, layer) => {
        layer.on({
          click: () => {
            const { suitability, recommendation } = calculateSuitability(feature.properties);
            onCellClick({ ...feature.properties, suitability, recommendation });
          }
        });
      }}
    />
  );
};

/**
 * Main Map Container component.
 * 
 * @param {Object} props
 * @param {string} props.activeLayer - The currently active data layer.
 * @param {function} props.onCellSelect - Callback for district selection.
 * @param {Object|null} props.selectedCell - Data of the currently selected district.
 */
const MapContainer = ({ activeLayer, onCellSelect, selectedCell }) => {
  return (
    <div className="absolute inset-0 z-0 bg-surface-dim">
      <LeafletMap center={center} zoom={13} zoomControl={false} style={{ height: '100%', width: '100%', background: 'transparent' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          className="opacity-40 mix-blend-multiply"
        />
        <GeoJSONLayer 
          activeLayer={activeLayer} 
          onCellClick={onCellSelect} 
          selectedCellId={selectedCell?.name} 
        />
        <MapControls />
      </LeafletMap>
    </div>
  );
};

export default MapContainer;

