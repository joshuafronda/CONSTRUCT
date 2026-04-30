import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function Accordion({ title, children, defaultOpen = false }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`border-2 md:border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] transition-colors duration-200 ${isOpen ? 'bg-[#D02020]' : 'bg-white'}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 md:p-6 text-left active:translate-y-[1px] cursor-pointer"
      >
        <h3 className={`text-xl md:text-2xl font-bold uppercase tracking-tight ${isOpen ? 'text-white' : 'text-[#121212]'}`}>
          {title}
        </h3>
        <ChevronDown 
          className={`w-6 h-6 md:w-8 md:h-8 transition-transform duration-300 ${isOpen ? 'rotate-180 text-white' : 'text-[#121212]'}`} 
          strokeWidth={3}
        />
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-out bg-[#FFF9C4] ${isOpen ? 'max-h-96 md:max-h-[500px] border-t-2 md:border-t-4 border-[#121212] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="p-4 md:p-6 text-base md:text-lg font-medium text-[#121212]">
          {children}
        </div>
      </div>
    </div>
  );
}
