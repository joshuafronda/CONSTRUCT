import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  decoration?: 'circle' | 'square' | 'triangle' | 'none';
  decorationColor?: 'red' | 'blue' | 'yellow';
}

export function Card({ decoration = 'none', decorationColor = 'red', className = '', ...props }: CardProps) {
  const baseStyles = "bg-white border-2 md:border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] md:shadow-[8px_8px_0px_0px_black] p-6 lg:p-8 transition-transform duration-200 ease-out hover:-translate-y-1 md:hover:-translate-y-2 relative group";
  
  const colors = {
    red: 'bg-[#D02020]',
    blue: 'bg-[#1040C0]',
    yellow: 'bg-[#F0C020]'
  };

  return (
    <div className={`${baseStyles} ${className}`} {...props}>
      {decoration !== 'none' && (
        <div className={`absolute top-4 right-4 w-3 h-3 md:w-4 md:h-4 border-[2px] md:border-[3px] border-[#121212] group-hover:scale-110 transition-transform ${colors[decorationColor]} ${
          decoration === 'circle' ? 'rounded-full' : 
          decoration === 'triangle' ? '[clip-path:polygon(50%_0%,0%_100%,100%_100%)] border-none' : 
          'rounded-none'
        }`} />
      )}
      {props.children}
    </div>
  );
}
