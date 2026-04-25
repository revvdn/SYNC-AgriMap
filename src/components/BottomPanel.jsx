/**
 * @file BottomPanel.jsx
 * @description Floating summary panel for regional agricultural statistics.
 */

import React from 'react';

/**
 * Bottom panel that displays high-level suitability statistics for the entire region.
 * 
 * @returns {JSX.Element}
 */
const BottomPanel = () => {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 w-11/12 max-w-2xl bg-surface-container-highest/85 backdrop-blur-2xl rounded-xl shadow-[0_30px_60px_rgb(56,56,48,0.1)] p-6 flex items-center justify-between">
      <div>
        <h4 className="font-headline font-bold text-on-surface mb-1">Region Summary</h4>
        <p className="text-sm text-on-surface-variant font-medium">Surakarta Overview</p>
      </div>
      <div className="flex gap-6">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-headline font-black text-primary">65%</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant">S1 (Ideal)</span>
        </div>
        <div className="w-px bg-outline-variant/30 h-10 self-center"></div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-headline font-black text-secondary">25%</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant">S2 (Mod.)</span>
        </div>
        <div className="w-px bg-outline-variant/30 h-10 self-center"></div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-headline font-black text-on-surface-variant">10%</span>
          <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant">N (Unsuitable)</span>
        </div>
      </div>
      <div className="bg-surface-container-low rounded-lg px-4 py-2 border border-outline-variant/20 flex flex-col justify-center">
        <span className="text-[10px] uppercase tracking-wider font-bold text-on-surface-variant mb-1 block">Top Recommended</span>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-tertiary text-lg">grass</span>
          <span className="font-headline font-bold text-tertiary">Rice</span>
        </div>
      </div>
    </div>
  );
};

export default BottomPanel;
