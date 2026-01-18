// Helper utilities
import { format, addDays, addWeeks, addMonths } from 'date-fns';
import { LineItem, RecurringPattern } from '@/types';

// Format currency
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
};

// Format phone number
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
};

// Generate invoice number
export const generateInvoiceNumber = (businessId: string, invoiceCount: number): string => {
  const date = format(new Date(), 'yyyyMM');
  const number = (invoiceCount + 1).toString().padStart(4, '0');
  return `INV-${businessId.substring(0, 3).toUpperCase()}-${date}-${number}`;
};

// Generate quote number
export const generateQuoteNumber = (businessId: string, quoteCount: number): string => {
  const date = format(new Date(), 'yyyyMM');
  const number = (quoteCount + 1).toString().padStart(4, '0');
  return `QT-${businessId.substring(0, 3).toUpperCase()}-${date}-${number}`;
};

// Calculate line items total
export const calculateLineItemsTotal = (items: LineItem[]): number => {
  return items.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);
};

// Calculate invoice totals
export const calculateInvoiceTotals = (
  items: LineItem[],
  taxRate: number = 0,
  discount: number = 0
): { subtotal: number; tax: number; total: number } => {
  const subtotal = calculateLineItemsTotal(items);
  const tax = subtotal * (taxRate / 100);
  const total = subtotal + tax - discount;
  return { subtotal, tax, total };
};

// Get next recurring dates
export const getNextRecurringDate = (
  currentDate: Date,
  pattern: RecurringPattern
): Date | null => {
  if (!pattern) return null;

  switch (pattern.frequency) {
    case 'weekly':
      return addWeeks(currentDate, 1);
    case 'biweekly':
      return addWeeks(currentDate, 2);
    case 'monthly':
      return addMonths(currentDate, 1);
    default:
      return null;
  }
};

// Get all recurring dates until end date
export const getRecurringDates = (
  startDate: Date,
  pattern: RecurringPattern
): Date[] => {
  const dates: Date[] = [startDate];
  let currentDate = startDate;

  const maxOccurrences = pattern.occurrences || 52; // Default: 1 year of weekly
  const endDate = pattern.endDate || addMonths(startDate, 12);

  for (let i = 0; i < maxOccurrences; i++) {
    const nextDate = getNextRecurringDate(currentDate, pattern);
    if (!nextDate || nextDate > endDate) break;
    dates.push(nextDate);
    currentDate = nextDate;
  }

  return dates;
};

// Format job duration to readable time
export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
};

// Calculate job duration from clock in/out
export const calculateJobDuration = (clockIn: Date, clockOut: Date): number => {
  const diff = clockOut.getTime() - clockIn.getTime();
  return Math.round(diff / (1000 * 60)); // Return in minutes
};

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Format address
export const formatAddress = (address: string, city?: string, state?: string, zip?: string): string => {
  const parts = [address];
  if (city) parts.push(city);
  if (state) parts.push(state);
  if (zip) parts.push(zip);
  return parts.filter(Boolean).join(', ');
};

// Get initials from name
export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n.charAt(0).toUpperCase())
    .join('');
};

// Get color from status
export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    scheduled: '#0891B2',
    'in-progress': '#F59E0B',
    completed: '#10B981',
    cancelled: '#EF4444',
    draft: '#64748B',
    sent: '#0891B2',
    viewed: '#06B6D4',
    partial: '#F59E0B',
    paid: '#10B981',
    overdue: '#EF4444',
    accepted: '#10B981',
    rejected: '#EF4444',
    expired: '#64748B',
  };
  return colors[status] || '#64748B';
};

// Get status badge background
export const getStatusBgColor = (status: string): string => {
  const colors: Record<string, string> = {
    scheduled: '#E0F2FE',
    'in-progress': '#FEF3C7',
    completed: '#D1FAE5',
    cancelled: '#FEE2E2',
    draft: '#F1F5F9',
    sent: '#E0F2FE',
    viewed: '#CFFAFE',
    partial: '#FEF3C7',
    paid: '#D1FAE5',
    overdue: '#FEE2E2',
    accepted: '#D1FAE5',
    rejected: '#FEE2E2',
    expired: '#F1F5F9',
  };
  return colors[status] || '#F1F5F9';
};

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: any;
  return function executedFunction(...args: Parameters<T>) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Sleep function (for testing/delays)
export const sleep = (ms: number): any => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
