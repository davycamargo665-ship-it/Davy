import React, { useState } from 'react';
import { Button } from '../Button';
import { KitItem } from '../../types';

interface Props {
  itemsName: string[];
  onNext: (itemsWithCost: KitItem[]) => void;
}

export const CostScreen: React.FC<Props> = ({ itemsName, onNext }) => {
  const [costs, setCosts] = useState<Record<string, string>>({});

  const handleCostChange = (index: number, value: string) => {
    setCosts(prev => ({ ...prev, [index]: value }));
  };

  const handleNext = () => {
    const itemsWithCost: KitItem[] = itemsName.map((name, index) => ({
      id: `item-${index}`,
      name,
      cost: parseFloat(costs[index] || '0')
    }));

    // Validation: Check if any cost is 0 or invalid? 
    // Allowing 0 for flexibility, but could warn.
    onNext(itemsWithCost);
  };

  const isValid = itemsName.every((_, index) => {
    const val = parseFloat(costs[index]);
    return !isNaN(val) && val >= 0;
  });

  return (
    <div className="flex flex-col h-full max-w-lg mx-auto w-full animate-fade-in">
      <h2 className="text-2xl font-bold text-viniluz-blue mb-2 text-center">Adicionar Custo</h2>
      <p className="text-gray-500 text-center mb-6 text-sm">Informe o custo unitário (R$) para cada item.</p>

      <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-3 pb-4">
        {itemsName.map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between gap-4">
            <span className="font-medium text-gray-700 flex-1 break-words">{item}</span>
            <div className="flex items-center gap-2 w-32">
              <span className="text-gray-400 font-medium">R$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={costs[index] || ''}
                onChange={(e) => handleCostChange(index, e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-viniluz-orange focus:border-transparent text-right font-mono text-lg text-gray-900 bg-white"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <Button onClick={handleNext} fullWidth variant="primary" disabled={!isValid}>
          Pronto
        </Button>
      </div>
    </div>
  );
};