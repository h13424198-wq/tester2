
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-b-xl shadow-lg mb-6 sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>
            <path d="M22 10a3 3 0 0 0-3-3h-2.207a5.502 5.502 0 0 0-10.702.5"/>
        </svg>
        <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          제주도 날씨 데이터 시각화
        </h1>
      </div>
    </header>
  );
};

export default Header;
