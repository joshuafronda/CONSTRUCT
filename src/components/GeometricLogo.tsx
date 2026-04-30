import React from 'react';

export function GeometricLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-end gap-[4px] ${className}`}>
      <div className="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px] rounded-full bg-[#1040C0]" />
      <div className="w-[18px] h-[18px] sm:w-[24px] sm:h-[24px] bg-[#D02020]" />
      <div className="w-0 h-0 border-l-[9px] sm:border-l-[12px] border-l-transparent border-r-[9px] sm:border-r-[12px] border-r-transparent border-b-[18px] sm:border-b-[24px] border-b-[#F0C020]" />
    </div>
  );
}
