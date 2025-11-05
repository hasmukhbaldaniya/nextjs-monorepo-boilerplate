import clsx, { ClassValue } from 'clsx';

/**
 * Utility function for constructing className strings conditionally
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

