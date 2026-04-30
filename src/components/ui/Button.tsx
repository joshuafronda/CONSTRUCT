import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'yellow' | 'outline' | 'ghost';
  shape?: 'square' | 'pill';
}

export function Button({ variant = 'primary', shape = 'square', className = '', ...props }: ButtonProps) {
  const baseStyles = "uppercase font-bold tracking-wider transition-all duration-200 ease-out flex items-center justify-center px-6 py-3 cursor-pointer";
  
  const shapeStyles = shape === 'pill' ? 'rounded-full' : 'rounded-none';
  
  // Hard shadows translate to actual push down removing shadow
  const activeStyles = variant !== 'ghost' ? 'active:translate-x-[2px] active:translate-y-[2px] active:shadow-none' : 'active:translate-y-[1px]';

  const responsiveBorder = "border-2 md:border-4 border-[#121212]";
  
  const variants = {
    primary: `bg-[#D02020] text-white ${responsiveBorder} shadow-[3px_3px_0px_0px_black] sm:shadow-[4px_4px_0px_0px_black] hover:bg-[#D02020]/90`,
    secondary: `bg-[#1040C0] text-white ${responsiveBorder} shadow-[3px_3px_0px_0px_black] sm:shadow-[4px_4px_0px_0px_black] hover:bg-[#1040C0]/90`,
    yellow: `bg-[#F0C020] text-[#121212] ${responsiveBorder} shadow-[3px_3px_0px_0px_black] sm:shadow-[4px_4px_0px_0px_black] hover:bg-[#F0C020]/90`,
    outline: `bg-white text-[#121212] ${responsiveBorder} shadow-[3px_3px_0px_0px_black] sm:shadow-[4px_4px_0px_0px_black] hover:bg-gray-50`,
    ghost: "border-none text-[#121212] hover:bg-[#E0E0E0] bg-transparent"
  };

  return (
    <button 
      className={`${baseStyles} ${shapeStyles} ${variants[variant]} ${activeStyles} ${className}`}
      {...props}
    />
  );
}
