import React, { useState } from 'react';
import { Button } from '../Button';

interface Props {
  onNext: (margin: number) => void;
}

export const MarginScreen: React.FC<Props> = ({ onNext }) => {
  const [margin, setMargin] = useState<string>('30'); // Default to 30%

  const handleNext = () => {
    const marginValue = parseFloat(margin);
    if (!isNaN(marginValue)) {
      onNext(marginValue);
    }
  };

  return (
    <div className="flex flex-col justify-center max-w-md mx-auto w-full min-h-[50vh] animate-fade-in">
      <h2 className="text-2xl font-bold text-viniluz-blue mb-8 text-center">Margem de Lucro</h2>

      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col items-center">
        <label className="text-gray-600 font-medium mb-4 block">
          Defina a porcentagem de lucro desejada sobre o custo total.
        </label>
        
        <div className="relative w-full max-w-[200px] mb-8">
          <input
            type="number"
            min="0"
            max="1000"
            value={margin}
            onChange={(e) => setMargin(e.target.value)}
            className="w-full text-center text-5xl font-bold text-viniluz-orange border-b-4 border-viniluz-orange focus:outline-none focus:border-viniluz-blue transition-colors py-2 bg-transparent"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-400">%</span>
        </div>

        <div className="flex gap-2 mb-2 w-full justify-center">
           {[20, 30, 50, 100].map(val => (
             <button
               key={val}
               onClick={() => setMargin(val.toString())}
               className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-viniluz-blue transition-colors"
             >
               {val}%
             </button>
           ))}
        </div>
      </div>

      <div className="mt-8">
        <Button onClick={handleNext} fullWidth variant="primary" disabled={!margin}>
          Finalizar
        </Button>
      </div>
    </div>
  );
};
