export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: 'food' | 'transport' | 'shopping' | 'utilities' | 'entertainment' | 'other';
  merchant: string;
  carbonEmission: number; // in kg CO2
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'bank';
  last4: string;
  name: string;
}
