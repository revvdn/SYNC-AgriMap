import React, { useState } from 'react';
import TopNavbar from './components/TopNavbar';
import Sidebar from './components/Sidebar';
import MapContainer from './components/MapContainer';
import PopupCard from './components/PopupCard';
import BottomPanel from './components/BottomPanel';

function App() {
  const [activeLayer, setActiveLayer] = useState('nitrogen');
  const [selectedCell, setSelectedCell] = useState(null);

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
