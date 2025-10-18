import type { Address } from '../types';

export const generateDeliveryEstimate = (address: Address): string => {
  // Generate random minutes for a plausible local delivery window
  const minMinutes = 25 + Math.floor(Math.random() * 20); // Result: 25-44
  const maxMinutes = 50 + Math.floor(Math.random() * 40); // Result: 50-89

  return `اليوم، بين ${minMinutes} و ${maxMinutes} دقيقة (${address.city})`;
};
