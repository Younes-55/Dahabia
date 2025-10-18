import type { Category } from '../types';
import { BottleIcon } from '../components/icons/BottleIcon';
import { CookieIcon } from '../components/icons/CookieIcon';
import { CheeseIcon } from '../components/icons/CheeseIcon';
import { CandyIcon } from '../components/icons/CandyIcon';
import { AppleIcon } from '../components/icons/AppleIcon';
import { DrumstickIcon } from '../components/icons/DrumstickIcon';
import { FishIcon } from '../components/icons/FishIcon';
import { SoapIcon } from '../components/icons/SoapIcon';

export const categories: Category[] = [
  { name: 'مشروبات غازية', icon: BottleIcon, color: 'bg-red-50', iconColor: 'text-red-600' },
  { name: 'بسكويت', icon: CookieIcon, color: 'bg-yellow-50', iconColor: 'text-yellow-600' },
  { name: 'حليب و مشتقاته', icon: CheeseIcon, color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'شكلاط و حلويات', icon: CandyIcon, color: 'bg-pink-50', iconColor: 'text-pink-600' },
  { name: 'فواكه و خضر', icon: AppleIcon, color: 'bg-green-50', iconColor: 'text-green-600' },
  { name: 'لحوم و دواجن', icon: DrumstickIcon, color: 'bg-orange-50', iconColor: 'text-orange-600' },
  { name: 'سمك', icon: FishIcon, color: 'bg-cyan-50', iconColor: 'text-cyan-600' },
  { name: 'تنظيف المنزل', icon: SoapIcon, color: 'bg-indigo-50', iconColor: 'text-indigo-600' },
];
