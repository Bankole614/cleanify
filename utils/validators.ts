// Validation utilities
import { User, Customer, Job, Invoice, Quote } from '@/types';

export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  phone: (phone: string): boolean => {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },

  zipCode: (zip: string): boolean => {
    const zipRegex = /^[\d\-]{5,10}$/;
    return zipRegex.test(zip);
  },

  minLength: (str: string, min: number): boolean => {
    return str.trim().length >= min;
  },

  maxLength: (str: string, max: number): boolean => {
    return str.trim().length <= max;
  },

  isPositive: (num: number): boolean => {
    return num > 0;
  },

  isValidDate: (date: any): boolean => {
    return date instanceof Date && !isNaN(date.getTime());
  },
};

export const validateCustomer = (customer: Partial<Customer>): string[] => {
  const errors: string[] = [];

  if (!customer.name?.trim()) {
    errors.push('Customer name is required');
  } else if (!validators.minLength(customer.name, 2)) {
    errors.push('Customer name must be at least 2 characters');
  }

  if (!customer.email?.trim()) {
    errors.push('Email is required');
  } else if (!validators.email(customer.email)) {
    errors.push('Invalid email format');
  }

  if (!customer.phone?.trim()) {
    errors.push('Phone number is required');
  } else if (!validators.phone(customer.phone)) {
    errors.push('Invalid phone number format');
  }

  if (!customer.address?.trim()) {
    errors.push('Address is required');
  }

  return errors;
};

export const validateJob = (job: Partial<Job>): string[] => {
  const errors: string[] = [];

  if (!job.customerId?.trim()) {
    errors.push('Customer is required');
  }

  if (!job.address?.trim()) {
    errors.push('Job address is required');
  }

  if (!validators.isPositive(job.price || 0)) {
    errors.push('Job price must be greater than 0');
  }

  if (!validators.isPositive(job.duration || 0)) {
    errors.push('Job duration must be greater than 0');
  }

  if (!validators.isValidDate(job.scheduledDate)) {
    errors.push('Valid scheduled date is required');
  }

  if (!job.scheduledTime?.trim()) {
    errors.push('Scheduled time is required');
  }

  return errors;
};

export const validateInvoice = (invoice: Partial<Invoice>): string[] => {
  const errors: string[] = [];

  if (!invoice.customerId?.trim()) {
    errors.push('Customer is required');
  }

  if (!invoice.invoiceNumber?.trim()) {
    errors.push('Invoice number is required');
  }

  if (!invoice.items || invoice.items.length === 0) {
    errors.push('Invoice must have at least one line item');
  }

  if (!validators.isPositive(invoice.total || 0)) {
    errors.push('Invoice total must be greater than 0');
  }

  if (!validators.isValidDate(invoice.dueDate)) {
    errors.push('Valid due date is required');
  }

  return errors;
};

export const validateQuote = (quote: Partial<Quote>): string[] => {
  const errors: string[] = [];

  if (!quote.customerId?.trim()) {
    errors.push('Customer is required');
  }

  if (!quote.items || quote.items.length === 0) {
    errors.push('Quote must have at least one line item');
  }

  if (!validators.isPositive(quote.total || 0)) {
    errors.push('Quote total must be greater than 0');
  }

  if (!validators.isValidDate(quote.validUntil)) {
    errors.push('Valid until date is required');
  }

  return errors;
};

export const validateUser = (user: Partial<User>): string[] => {
  const errors: string[] = [];

  if (!user.email?.trim()) {
    errors.push('Email is required');
  } else if (!validators.email(user.email)) {
    errors.push('Invalid email format');
  }

  if (!user.firstName?.trim()) {
    errors.push('First name is required');
  }

  if (!user.lastName?.trim()) {
    errors.push('Last name is required');
  }

  if (!user.phone?.trim()) {
    errors.push('Phone number is required');
  } else if (!validators.phone(user.phone)) {
    errors.push('Invalid phone number format');
  }

  if (!user.role) {
    errors.push('User role is required');
  }

  return errors;
};
