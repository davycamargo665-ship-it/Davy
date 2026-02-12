import React, { useEffect, useState } from 'react';
import { Button } from '../Button';
import { KitData } from '../../types';
import { DEFAULT_SALES_TIPS } from '../../constants';
import { Logo } from '../Logo';
import { generateKitNameSuggestions } from '../../services/geminiService';

interface Props {
  data: KitData;
  onReset: () => void;
  onSave: (kitName?: string) => void;
}

export const ResultScreen: React.FC<Props> = ({ data, onReset, onSave }) => {
  const [suggestedNames, setSuggestedNames] = useState<string[]>([]);
  const [selectedName, setSelectedName] = useState<string>('');
  const [isLoadingNames, setIsLoadingNames] = useState(true);

  const totalCost = data.items.reduce((sum, item) => sum + item.cost, 0);
  const finalPrice = totalCost * (1 + data.margin / 100);
  const profit = finalPrice - totalCost;

  useEffect(() => {
    const fetchNames = async () => {
      setIsLoadingNames(true);
      const itemsNames = data.items.map(i => i.name);
      const names = await generateKitNameSuggestions(itemsNames);
      setSuggestedNames(names);
      if (names.length > 0) setSelectedName(names[0]);
      setIsLoadingNames(false);
    };

    fetchNames();
  }, [data.items]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-lg mx-auto animate-fade-in pb-8">
      <div className="text-center mb-6">
        <Logo size="sm" />
        <h2 className="text-2xl font-bold text-gray-800 mt-2">Resultado do Kit</h2>
      </div>

      {/* Financial Summary Card */}
      <div className="bg-gradient-to-br from-viniluz-blue to-blue-900 text-white p-6 rounded-2xl shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-2 text-blue-200 text-sm">
            <span>Custo Total</span>
            <span>{formatCurrency(totalCost)}</span>
          </div>
          <div className="flex justify-between items-end mb-4 text-blue-200 text-sm border-b border-blue-700/50 pb-2">
            <span>Margem ({data.margin}%)</span>
            <span>+ {formatCurrency(profit)}</span>
          </div>
          <div className="text-center mt-4">
            <span className="block text-blue-200 text-sm mb-1 uppercase tracking-wider">Preço Final Sugerido</span>
            <span className="block text-4xl font-bold text-white tracking-tight">{formatCurrency(finalPrice)}</span>
          </div>
        </div>
      </div>

      {/* Suggested Names Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <h3 className="font-bold text-gray-700 mb-3 text-sm uppercase tracking-wide flex items-center gap-2">
           🏷️ Sugestões de Nome
           {isLoadingNames && <span className="text-xs font-normal text-gray-400 animate-pulse">(Gerando...)</span>}
        </h3>
        
        {!isLoadingNames && (
          <div className="flex flex-wrap gap-2">
            {suggestedNames.map((name, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedName(name)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                  selectedName === name 
                    ? 'bg-blue-50 border-viniluz-blue text-viniluz-blue ring-1 ring-viniluz-blue' 
                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Item List Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
        <h3 className="font-bold text-gray-700 mb-3 text-sm uppercase tracking-wide">Itens Incluídos</h3>
        <ul className="space-y-2 text-sm text-gray-600">
          {data.items.map((item, idx) => (
            <li key={idx} className="flex justify-between border-b border-gray-50 pb-1 last:border-0">
              <span className="truncate pr-4">{item.name}</span>
              <span className="font-mono text-gray-400">{formatCurrency(item.cost)}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Sales Tips */}
      <div className="space-y-3 mb-8">
        <h3 className="font-bold text-viniluz-orange mb-1 uppercase tracking-wide text-sm pl-1">Estratégias de Venda</h3>
        {DEFAULT_SALES_TIPS.map((tip, index) => (
          <div key={index} className="bg-orange-50 p-3 rounded-lg border-l-4 border-viniluz-orange">
            <h4 className="font-bold text-orange-900 text-sm">{tip.title}</h4>
            <p className="text-orange-800 text-xs mt-1 leading-relaxed">{tip.description}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-4 mt-auto">
        <Button onClick={() => onSave(selectedName)} variant="secondary">
          Salvar Kit
        </Button>
        <Button onClick={onReset} variant="outline">
          Criar Novo
        </Button>
      </div>
    </div>
  );
};