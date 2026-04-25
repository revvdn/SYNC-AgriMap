/**
 * @file PopupCard.jsx
 * @description Detail card component that displays environmental data and recommendations for a selected district.
 */

import React from 'react';

/**
 * Popup component for showing district details.
 * 
 * @param {Object} props
 * @param {Object|null} props.data - The district data to display.
 * @param {function} props.onClose - Callback to close the popup.
 * @returns {JSX.Element|null}
 */
const PopupCard = ({ data, onClose }) => {
  if (!data) return null;


  return (
    <div className="absolute top-1/2 left-1/3 transform translate-x-16 -translate-y-1/2 z-30 w-80 bg-surface/90 backdrop-blur-xl rounded-xl shadow-[0_20px_60px_rgb(56,56,48,0.12)] p-6 overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-headline font-bold text-lg text-on-surface">{data.name}</h3>
          <p className="text-xs text-on-surface-variant font-medium">Solo Region • Agronomy Data</p>
        </div>
        <button onClick={onClose} className="text-on-surface-variant hover:text-primary transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-surface-container-low rounded-lg p-3">
          <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold block mb-1">Nitrogen</span>
          <span className="font-headline font-extrabold text-lg text-primary">{data.nitrogen} <span className="text-xs font-normal">mg/kg</span></span>
        </div>
        <div className="bg-surface-container-low rounded-lg p-3">
          <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold block mb-1">Phosphorus</span>
          <span className="font-headline font-extrabold text-lg text-on-surface">{data.phosphorus} <span className="text-xs font-normal">mg/kg</span></span>
        </div>
        <div className="bg-surface-container-low rounded-lg p-3">
          <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold block mb-1">Potassium</span>
          <span className="font-headline font-extrabold text-lg text-on-surface">{data.potassium} <span className="text-xs font-normal">mg/kg</span></span>
        </div>
        <div className="bg-surface-container-low rounded-lg p-3">
          <span className="text-[10px] uppercase tracking-wider text-on-surface-variant font-bold block mb-1">Environment</span>
          <span className="font-headline font-bold text-sm text-on-surface block">{data.temperature}°C <span className="text-on-surface-variant">|</span> {data.humidity}%<span className="text-[10px] font-normal material-symbols-outlined align-middle ml-1">water_drop</span></span>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between bg-primary-container/30 rounded-full px-4 py-2">
          <span className="text-xs font-bold text-on-surface">Suitability</span>
          <span className="bg-primary-container text-on-primary-container text-xs font-bold px-2 py-1 rounded-full">{data.suitability}</span>
        </div>
        <div className="flex items-center justify-between bg-tertiary-container/20 rounded-full px-4 py-2">
          <span className="text-xs font-bold text-on-surface">Recommendation</span>
          <span className="text-tertiary font-bold text-sm">{data.recommendation}</span>
        </div>
      </div>
    </div>
  );
};

export default PopupCard;
