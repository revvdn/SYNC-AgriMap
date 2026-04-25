/**
 * @file App.jsx
 * @description Main application component for SYNC-AgriMap.
 * Manages the global state for active map layers and selected administrative districts.
 */

import React, { useState } from 'react';
import TopNavbar from './components/TopNavbar';
import Sidebar from './components/Sidebar';
import MapContainer from './components/MapContainer';
import PopupCard from './components/PopupCard';
import BottomPanel from './components/BottomPanel';

/**
 * Root component of the AgriMap dashboard.
 * 
 * @component
 * @returns {JSX.Element} The rendered dashboard layout.
 */
function App() {
  /** @type {[string, function]} State for the currently active data layer (e.g., 'nitrogen', 'phosphorus') */
  const [activeLayer, setActiveLayer] = useState('nitrogen');

  /** @type {[Object|null, function]} State for the currently selected district data from the map */
  const [selectedCell, setSelectedCell] = useState(null);

  /**
   * Resets the selected cell state to close the detail popup.
   */
  const handleClosePopup = () => {
    setSelectedCell(null);
  };

  return (
    <>
      <TopNavbar />
      <div className="flex flex-1 relative overflow-hidden h-[calc(100vh-72px)] w-full">
        <Sidebar activeLayer={activeLayer} setActiveLayer={setActiveLayer} />
        
        <main className="flex-1 relative md:ml-72 bg-surface-dim h-full">
          <MapContainer 
            activeLayer={activeLayer} 
            selectedCell={selectedCell} 
            onCellSelect={setSelectedCell} 
          />
          
          <PopupCard 
            data={selectedCell} 
            onClose={handleClosePopup} 
          />
          
          <BottomPanel />
        </main>
      </div>
    </>
  );
}

export default App;

