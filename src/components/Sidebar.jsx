/**
 * @file Sidebar.jsx
 * @description Sidebar component for layer selection and environmental controls.
 */

import React from 'react';

/**
 * Sidebar component containing layer selection radio buttons and range indicators.
 * 
 * @param {Object} props
 * @param {string} props.activeLayer - Currently selected map layer.
 * @param {function} props.setActiveLayer - State setter for the active layer.
 * @returns {JSX.Element}
 */
const Sidebar = ({ activeLayer, setActiveLayer }) => {
  /**
   * Handles the change event for layer selection.
   * @param {string} layer - The name of the layer to activate.
   */
  const handleLayerChange = (layer) => {
    setActiveLayer(layer);
  };


  return (
    <aside className="fixed left-0 top-0 h-full flex flex-col py-8 z-40 bg-[#f6f4ea] dark:bg-stone-900 w-72 rounded-r-[3rem] overflow-hidden tonal-shift no-border shadow-2xl shadow-[#383830]/5 hidden md:flex">
      <div className="px-6 mb-8 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-2xl">agriculture</span>
        </div>
        <div>
          <h2 className="text-lg font-['Manrope'] font-bold text-[#446e42]">Terrace Layers</h2>
          <p className="text-xs text-on-surface-variant">Active GIS Filters</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 font-['Plus_Jakarta_Sans'] text-sm">
        <div className="space-y-6">
          
          <div className="bg-surface-container-low rounded-xl p-4">
            <label className="flex items-center gap-3 mb-2 font-medium text-on-surface cursor-pointer text-[#383830]/70 dark:text-stone-400 hover:bg-[#eae8dd] dark:hover:bg-stone-800 rounded-full mx-2 px-3 py-2 hover:translate-x-1 transition-transform duration-300">
              <input 
                checked={activeLayer === 'nitrogen'} 
                onChange={() => handleLayerChange('nitrogen')}
                className="text-primary focus:ring-primary h-4 w-4 bg-surface-container-highest border-outline-variant" 
                name="layer" 
                type="radio"
              />
              <span className="material-symbols-outlined text-xl">opacity</span>
              <span>Nitrogen (N)</span>
            </label>
            <div className="pl-10 pr-2">
              <input className="w-full" max="100" min="0" type="range" defaultValue="45" readOnly />
              <div className="flex justify-between text-xs text-on-surface-variant mt-1"><span>0</span><span>100 mg/kg</span></div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4">
            <label className="flex items-center gap-3 mb-2 font-medium text-on-surface cursor-pointer text-[#383830]/70 dark:text-stone-400 hover:bg-[#eae8dd] dark:hover:bg-stone-800 rounded-full mx-2 px-3 py-2 hover:translate-x-1 transition-transform duration-300">
              <input 
                checked={activeLayer === 'phosphorus'} 
                onChange={() => handleLayerChange('phosphorus')}
                className="text-primary focus:ring-primary h-4 w-4 bg-surface-container-highest border-outline-variant" 
                name="layer" 
                type="radio"
              />
              <span className="material-symbols-outlined text-xl">tapas</span>
              <span>Phosphorus (P)</span>
            </label>
            <div className="pl-10 pr-2">
              <input className="w-full" max="50" min="0" type="range" defaultValue="12" readOnly />
              <div className="flex justify-between text-xs text-on-surface-variant mt-1"><span>0</span><span>50 mg/kg</span></div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4">
            <label className="flex items-center gap-3 mb-2 font-medium text-on-surface cursor-pointer text-[#383830]/70 dark:text-stone-400 hover:bg-[#eae8dd] dark:hover:bg-stone-800 rounded-full mx-2 px-3 py-2 hover:translate-x-1 transition-transform duration-300">
              <input 
                checked={activeLayer === 'potassium'} 
                onChange={() => handleLayerChange('potassium')}
                className="text-primary focus:ring-primary h-4 w-4 bg-surface-container-highest border-outline-variant" 
                name="layer" 
                type="radio"
              />
              <span className="material-symbols-outlined text-xl">grain</span>
              <span>Potassium (K)</span>
            </label>
            <div className="pl-10 pr-2">
              <input className="w-full" max="300" min="0" type="range" defaultValue="150" readOnly />
              <div className="flex justify-between text-xs text-on-surface-variant mt-1"><span>0</span><span>300 mg/kg</span></div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4">
            <label className="flex items-center gap-3 mb-2 font-medium text-on-surface cursor-pointer text-[#383830]/70 dark:text-stone-400 hover:bg-[#eae8dd] dark:hover:bg-stone-800 rounded-full mx-2 px-3 py-2 hover:translate-x-1 transition-transform duration-300">
              <input 
                checked={activeLayer === 'temperature'} 
                onChange={() => handleLayerChange('temperature')}
                className="text-primary focus:ring-primary h-4 w-4 bg-surface-container-highest border-outline-variant" 
                name="layer" 
                type="radio"
              />
              <span className="material-symbols-outlined text-xl">thermostat</span>
              <span>Temperature</span>
            </label>
            <div className="pl-10 pr-2">
              <input className="w-full" max="40" min="15" type="range" defaultValue="28" readOnly />
              <div className="flex justify-between text-xs text-on-surface-variant mt-1"><span>15</span><span>40 °C</span></div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-4">
            <label className="flex items-center gap-3 mb-2 font-medium text-on-surface cursor-pointer text-[#383830]/70 dark:text-stone-400 hover:bg-[#eae8dd] dark:hover:bg-stone-800 rounded-full mx-2 px-3 py-2 hover:translate-x-1 transition-transform duration-300">
              <input 
                checked={activeLayer === 'humidity'} 
                onChange={() => handleLayerChange('humidity')}
                className="text-primary focus:ring-primary h-4 w-4 bg-surface-container-highest border-outline-variant" 
                name="layer" 
                type="radio"
              />
              <span className="material-symbols-outlined text-xl">water_drop</span>
              <span>Humidity</span>
            </label>
            <div className="pl-10 pr-2">
              <input className="w-full" max="100" min="0" type="range" defaultValue="75" readOnly />
              <div className="flex justify-between text-xs text-on-surface-variant mt-1"><span>0</span><span>100 %</span></div>
            </div>
          </div>

        </div>
      </div>
      <div className="p-6 mt-auto">
        <button className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold hover:opacity-90 transition-opacity mb-4 bg-gradient-to-tr from-[#446e42] to-[#bfefb8]">
          Export Data
        </button>
        <a className="flex items-center gap-3 text-on-surface-variant hover:text-primary transition-colors text-[#383830]/70 dark:text-stone-400 hover:bg-[#eae8dd] dark:hover:bg-stone-800 rounded-full mx-2 px-3 py-2" href="#">
          <span className="material-symbols-outlined">help</span>
          <span className="font-medium text-sm">Help Center</span>
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
