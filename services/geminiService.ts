import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const KIT_THEMES = [
  {
    name: "Instalação Elétrica Residencial",
    prompt: "Lista de materiais técnicos para instalação elétrica básica. Use termos reais de mercado brasileiro.",
    fallback: ["Disjuntor DIN 20A", "Cabo Flexível 2.5mm", "Eletroduto Corrugado 3/4", "Caixa de Luz 4x2"]
  },
  {
    name: "Iluminação LED Decorativa",
    prompt: "Componentes reais para instalar iluminação LED. Não use nomes fictícios.",
    fallback: ["Fita LED 12V 5m", "Fonte Colmeia 10A", "Perfil de Alumínio Sobrepor", "Controladora RGB"]
  },
  {
    name: "Acabamento Elétrico",
    prompt: "Itens de acabamento elétrico (tomadas e interruptores). Use padrões brasileiros.",
    fallback: ["Conjunto Tomada 10A", "Módulo Interruptor Simples", "Placa 4x2 Cega", "Suporte 4x2"]
  },
  {
    name: "Infraestrutura e Conexão",
    prompt: "Acessórios técnicos para conexões elétricas seguras.",
    fallback: ["Conector de Torção", "Fita Isolante 20m", "Abraçadeira de Nylon", "Terminal Ilhós"]
  }
];

export const generateKitSuggestion = async (): Promise<string[]> => {
  // Select a random theme to ensure suggestions change every time
  const theme = KIT_THEMES[Math.floor(Math.random() * KIT_THEMES.length)];
  
  try {
    const model = 'gemini-3-flash-preview';
    
    // Updated prompt to be strictly Portuguese and Technical
    const promptText = `Atue como um vendedor experiente de material elétrico no Brasil.
    Gere uma lista técnica com 2 a 4 produtos reais para montar um kit de '${theme.name}'.
    
    Regras Obrigatórias:
    1. Responda APENAS em Português do Brasil.
    2. Liste nomes técnicos reais de produtos (ex: "Cabo PP 2x1.5mm", "Disjuntor Bipolar").
    3. NÃO invente nomes de marcas ou nomes criativos (como "Lumix", "Glow", "PowerKit").
    4. Liste apenas os componentes individuais.
    
    Contexto do kit: ${theme.prompt}`;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    if (response.text) {
      const items = JSON.parse(response.text);
      if (Array.isArray(items)) {
        // Limit to 4 items max
        return items.slice(0, 4);
      }
    }
    
    return theme.fallback;
  } catch (error) {
    console.error("Error generating kit:", error);
    return theme.fallback;
  }
};

export const generateKitNameSuggestions = async (items: string[]): Promise<string[]> => {
  try {
    const model = 'gemini-3-flash-preview';
    const itemsList = items.join(', ');
    
    const promptText = `Crie 3 sugestões de nomes comerciais curtos, profissionais e atraentes para um kit de produtos elétricos contendo: ${itemsList}.
    
    Regras:
    1. Os nomes devem soar profissionais (ex: "Kit Instalação Pró", "Combo Elétrica Básica").
    2. Evite nomes muito longos.
    3. Retorne apenas os nomes.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: promptText,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    if (response.text) {
      const names = JSON.parse(response.text);
      if (Array.isArray(names)) {
        return names.slice(0, 3);
      }
    }
    return ["Kit Personalizado Viniluz", "Kit Instalação", "Combo de Materiais"];
  } catch (error) {
    console.error("Error generating kit names:", error);
    return ["Kit Personalizado Viniluz", "Kit Instalação", "Combo de Materiais"];
  }
};