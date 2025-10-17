import type { Address } from '../types';

export const addresses: Address[] = [
  {
    id: 1,
    type: 'home',
    street: 'شارع الحسن الثاني، إقامة 15، شقة 5',
    city: 'الدار البيضاء',
    isDefault: true,
  },
  {
    id: 2,
    type: 'work',
    street: 'منطقة الأعمال سيدي معروف، مبنى 3، الطابق 2',
    city: 'الدار البيضاء',
    isDefault: false,
  },
];
