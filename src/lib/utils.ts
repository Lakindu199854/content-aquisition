import { clsx, type ClassValue } from 'clsx';
import { addDays, format, startOfHour } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Helper function to get the beginning of the last hour in EST
export const getLastHourStart = (): string => {
  const now = new Date();
  const estDate = toZonedTime(now, 'America/New_York'); // Convert to EST
  const fromDate = startOfHour(estDate); // Start of the last hour
  return format(fromDate, 'yyyy-MM-dd-HH:mm'); // Return in YYYY-MM-DD-HH:MM format
};

// Helper function to get the date three days from now in EST
export const getThreeDaysFromNow = (): string => {
  const now = new Date();
  const estDate = toZonedTime(now, 'America/New_York'); // Convert to EST
  const toDate = addDays(estDate, 3); // Three days from now
  return format(toDate, 'yyyy-MM-dd-HH:mm'); // Return in YYYY-MM-DD-HH:MM format
};

export const currencyFormatter = (value: number) => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    // trailingZeroDisplay: 'stripIfInteger'
    //minimumFractionDigits: 0,
    maximumFractionDigits: 2, // Causes 2500.99 to be printed as $2,501
  });

  return formatter.format(value);
};

export async function downloadFile(args: { url: string; filename: string }) {
  const link = document.createElement('a');
  link.href = args.url;
  link.download = args.filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Checks if the code is running on the server.
 * @returns True if running on the server, false if in the browser.
 */
export function isServer(): boolean {
  return typeof window === 'undefined';
}

/**
 * Gets the auth token from storage
 * @returns The auth token if available, otherwise null
 */
export function getAuthToken(): string | null {
  // Don't try to access localStorage on the server
  if (isServer()) return null;

  return localStorage.getItem('Bearer') || null;
}

/**
 * Sets the auth token in storage
 * @param token The token to store
 */
export function setAuthToken(token: string): void {
  // Don't try to access localStorage on the server
  if (isServer()) return;

  localStorage.setItem('Bearer', token);
}

/**
 * Clears the auth token from storage
 */
export function clearAuthToken(): void {
  // Don't try to access localStorage on the server
  if (isServer()) return;

  localStorage.removeItem('Bearer');
  localStorage.removeItem('credentials');
}
