export enum Currency {
  USD = 'USD',
  HNL = 'HNL'
}

export enum Frequency {
  MONTHLY = 'MONTHLY',
  ANNUAL = 'ANNUAL'
}

export interface Subscription {
  id: string;
  name: string;
  price: number;
  currency: Currency;
  frequency: Frequency;
  paymentDate: number;
  createdAt?: string;
  updatedAt?: string;
}
