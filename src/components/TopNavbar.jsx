/**
 * @file TopNavbar.jsx
 * @description Global navigation bar component.
 */

import React from 'react';

/**
 * Top navigation bar featuring the application title and user profile actions.
 * 
 * @returns {JSX.Element}
 */
const TopNavbar = () => {
  return (
    <nav className="flex justify-between items-center w-full px-8 py-4 max-w-full docked full-width top-0 z-50 no-border bg-[#f6f4ea] dark:bg-stone-900 flat no-shadows hidden md:flex">
      <div className="flex items-center gap-8">
        <div className="text-2xl font-['Manrope'] font-black text-[#446e42] dark:text-[#bfefb8] tracking-tighter">
          The Cultivated Canvas
        </div>
        <div className="flex gap-6 font-['Manrope'] font-bold tracking-tight">
          <a className="text-[#383830]/60 dark:text-stone-400 font-medium hover:text-[#446e42] hover:bg-[#f6f4ea] dark:hover:bg-stone-800 rounded-full transition-all px-3 py-1" href="#">Dashboard</a>
          <a className="text-[#383830]/60 dark:text-stone-400 font-medium hover:text-[#446e42] hover:bg-[#f6f4ea] dark:hover:bg-stone-800 rounded-full transition-all px-3 py-1" href="#">Analytics</a>
          <a className="text-[#446e42] dark:text-[#bfefb8] font-bold border-b-2 border-[#446e42] pb-1 px-3 py-1 active:scale-95 duration-150" href="#">Field Maps</a>
          <a className="text-[#383830]/60 dark:text-stone-400 font-medium hover:text-[#446e42] hover:bg-[#f6f4ea] dark:hover:bg-stone-800 rounded-full transition-all px-3 py-1" href="#">Reports</a>
        </div>
      </div>
      <div className="flex items-center gap-4 text-[#446e42] dark:text-[#bfefb8]">
        <button className="p-2 hover:bg-[#f6f4ea] dark:hover:bg-stone-800 rounded-full transition-all flex items-center justify-center">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="p-2 hover:bg-[#f6f4ea] dark:hover:bg-stone-800 rounded-full transition-all flex items-center justify-center">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden ml-2 border-2 border-surface-container-high">
          <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMSiE8URDGqNasjKMC0LSkHsKL_iSbxCQqbUj0apCRHVKtBWJyl5MpXYHnJlXEYN1a8H0YFcf64nbIztYBu9UZx2FLWASOg1kMKn3n9uJDFdEw4jd1xNAdl7honRdYhARXqoSdtwo6Hn-aFqQAN9yxW07LO276X_lk5Aqwjoi6B8D9l6choSZjN84UlnxbZfKaXlN87wEOdRSFFSy2NWGeOLU7JdznPLGKPty4M_HsDTGko51HGDpyo8JLLGol2tJhW5VnxorszxxC"/>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
