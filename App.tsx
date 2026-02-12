import React, { useState } from 'react';
import { AppStep, KitData, KitItem } from './types';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { SuggestionScreen } from './components/screens/SuggestionScreen';
import { CostScreen } from './components/screens/CostScreen';
import { MarginScreen } from './components/screens/MarginScreen';
import { ResultScreen } from './components/screens/ResultScreen';

export default function App() {
  const [step, setStep] = useState<AppStep>(AppStep.WELCOME);
  const [kitData, setKitData] = useState<Partial<KitData>>({ items: [] });
  const [tempItemsNames, setTempItemsNames] = useState<string[]>([]);

  // Navigation Handlers
  const goWelcome = () => {
    setKitData({ items: [] });
    setStep(AppStep.WELCOME);
  };

  const goToSuggestion = () => setStep(AppStep.SUGGESTION);
  
  const goToCosts = (items: string[]) => {
    setTempItemsNames(items);
    setStep(AppStep.COSTS);
  };

  const goToMargin = (itemsWithCost: KitItem[]) => {
    setKitData(prev => ({ ...prev, items: itemsWithCost }));
    setStep(AppStep.MARGIN);
  };

  const goToResult = (margin: number) => {
    setKitData(prev => ({ ...prev, margin }));
    setStep(AppStep.RESULT);
  };

  const handleSave = (kitName?: string) => {
    const name = kitName || "Kit Sem Nome";
    // In a real app, this would save to a database or local storage
    alert(`Kit "${name}" Salvo com Sucesso!`);
  };

  // Render Logic
  const renderStep = () => {
    switch (step) {
      case AppStep.WELCOME:
        return <WelcomeScreen onNext={goToSuggestion} />;
      
      case AppStep.SUGGESTION:
        return <SuggestionScreen onNext={goToCosts} />;
      
      case AppStep.COSTS:
        return <CostScreen itemsName={tempItemsNames} onNext={goToMargin} />;
      
      case AppStep.MARGIN:
        return <MarginScreen onNext={goToResult} />;
      
      case AppStep.RESULT:
        // Ensure data is complete before rendering result
        if (!kitData.items || kitData.margin === undefined) return null;
        return (
          <ResultScreen 
            data={kitData as KitData} 
            onReset={goWelcome} 
            onSave={handleSave} 
          />
        );
        
      default:
        return <WelcomeScreen onNext={goToSuggestion} />;
    }
  };

  // Main Layout
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-6 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg bg-white sm:shadow-2xl sm:rounded-2xl min-h-[80vh] sm:min-h-[600px] flex flex-col relative overflow-hidden ring-1 ring-black/5">
        
        {/* Progress Bar (Optional Visual Aid) */}
        {step !== AppStep.WELCOME && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
            <div 
              className="h-full bg-viniluz-orange transition-all duration-500 ease-out"
              style={{
                width: `${
                  step === AppStep.SUGGESTION ? '25%' :
                  step === AppStep.COSTS ? '50%' :
                  step === AppStep.MARGIN ? '75%' :
                  '100%'
                }`
              }}
            />
          </div>
        )}

        <main className="flex-1 p-6 sm:p-8 flex flex-col">
          {renderStep()}
        </main>

        {/* Footer info (only on Welcome) */}
        {step === AppStep.WELCOME && (
          <footer className="p-4 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Viniluz. Todos os direitos reservados.
          </footer>
        )}
      </div>
    </div>
  );
}