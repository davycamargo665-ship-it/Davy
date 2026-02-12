import React, { useState } from 'react';
import { Button } from '../Button';
import { generateKitSuggestion } from '../../services/geminiService';

interface Props {
  onNext: (items: string[]) => void;
}

export const SuggestionScreen: React.FC<Props> = ({ onNext }) => {
  const [manualText, setManualText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSuggest = async () => {
    setIsLoading(true);
    try {
      const suggestions = await generateKitSuggestion();
      setManualText(suggestions.join('\n'));
    } catch (error) {
      console.error(error);
      alert("Não foi possível gerar sugestões agora. Tente novamente ou digite manualmente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = () => {
    // FIX: Only split by newline to support commas in product names (e.g. 2,5mm)
    const items = manualText
      .split('\n')
      .map(item => item.trim())
      .filter(item => item.length > 0);

    if (items.length === 0) {
      alert("Por favor, adicione pelo menos um item ao kit.");
      return;
    }

    if (items.length > 4) {
      alert(`O kit pode ter no máximo 4 itens. Atualmente você tem ${items.length} linhas preenchidas.`);
      return;
    }

    onNext(items);
  };

  return (
    <div className="flex flex-col h-full max-w-lg mx-auto w-full animate-fade-in">
      <h2 className="text-2xl font-bold text-viniluz-blue mb-6 text-center">Sugestão de Kit</h2>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1 flex flex-col gap-6">
        
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
          <p className="text-sm text-blue-800 mb-3 font-medium">
            Use nossa IA para sugerir uma combinação ou digite seus itens abaixo.
          </p>
          <Button 
            onClick={handleSuggest} 
            variant="secondary" 
            fullWidth 
            isLoading={isLoading}
          >
            ✨ Sugerir Kit Automático
          </Button>
        </div>

        <div className="flex-1 flex flex-col">
          <label className="text-sm font-semibold text-gray-700 mb-2">
            Itens do Kit (máximo 4 itens, um por linha):
          </label>
          <textarea
            className="w-full flex-1 min-h-[200px] p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-viniluz-blue focus:border-transparent resize-none text-gray-900 bg-white placeholder-gray-400 font-mono text-sm leading-relaxed"
            placeholder={`Exemplo:\nDisjuntor 20A\nCabo Flexível 2,5mm\nLâmpada LED`}
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
          />
          <p className="text-xs text-gray-400 text-right mt-2">
            {manualText.split('\n').filter(l => l.trim().length > 0).length}/4 itens
          </p>
        </div>
      </div>

      <div className="mt-6">
        <Button onClick={handleNext} fullWidth variant="primary" disabled={!manualText.trim()}>
          Pronto
        </Button>
      </div>
    </div>
  );
};