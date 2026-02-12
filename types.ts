export enum AppStep {
  WELCOME = 'WELCOME',
  SUGGESTION = 'SUGGESTION',
  COSTS = 'COSTS',
  MARGIN = 'MARGIN',
  RESULT = 'RESULT',
}

export interface KitItem {
  id: string;
  name: string;
  cost: number;
}

export interface KitData {
  items: KitItem[];
  margin: number;
}

export interface SalesTip {
  title: string;
  description: string;
}
