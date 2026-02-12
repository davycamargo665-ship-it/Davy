import React from 'react';
import { Logo } from '../Logo';
import { Button } from '../Button';

interface Props {
  onNext: () => void;
}

export const WelcomeScreen: React.FC<Props> = ({ onNext }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-12 animate-fade-in">
      <div className="scale-125 transform transition-transform duration-500 hover:scale-110">
        <Logo size="lg" />
      </div>
      
      <div className="space-y-4 max-w-md px-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Montakit Viniluz
        </h1>
        <p className="text-gray-600">
          Crie combinações perfeitas, calcule custos e defina margens de lucro para seus clientes de forma rápida e profissional.
        </p>
      </div>

      <div className="w-full max-w-xs px-6">
        <Button onClick={onNext} fullWidth variant="primary" className="text-lg py-4">
          Criar Kit
        </Button>
      </div>
    </div>
  );
};
