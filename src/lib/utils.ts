import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const lerp = (start: number, end: number, amount: number) =>
  start + (end - start) * amount;

export const formatNumber = (value: number) =>
  new Intl.NumberFormat('en-US').format(value);
