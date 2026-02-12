import React from 'react';

export const Logo: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'lg' }) => {
  const textSize = size === 'lg' ? 'text-4xl' : 'text-2xl';
  const subSize = size === 'lg' ? 'text-sm' : 'text-xs';

  return (
    <div className="flex flex-col items-center justify-center select-none">
      <div className={`font-black tracking-tighter ${textSize} italic flex items-baseline`}>
        <span className="text-viniluz-blue">VINI</span>
        <span className="text-viniluz-orange">LUZ</span>
      </div>
      <span className={`text-gray-500 font-medium tracking-widest uppercase ${subSize}`}>
        Suprimentos Visuais
      </span>
    </div>
  );
};
