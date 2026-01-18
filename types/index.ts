export type JobStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
export type JobType = 'residential' | 'commercial' | 'deep-clean' | 'move-out';
export type InvoiceStatus = 'draft' | 'sent' | 'viewed' | 'partial' | 'paid' | 'overdue' | 'cancelled';
export type QuoteStatus = 'draft' | 'sent' | 'viewed' | 'accepted' | 'rejected' | 'expired';
export type PaymentMethod = 'credit_card' | 'debit_card' | 'ach' | 'check' | 'cash' | 'other';
export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
export type UserRole = 'owner' | 'manager' | 'technician' | 'client';

export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  businessId?: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Customer {
  id: string;
  businessId?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
  state?: string;
  zipCode?: string;
  notes?: string;
  avatar?: string;
  totalJobs: number;
  lastService?: Date;
  isPriority?: boolean;
  serviceFrequency?: 'weekly' | 'biweekly' | 'monthly' | 'one-time';
  preferredTechnician?: string;
  paymentMethod?: PaymentMethod;
  paymentMethodId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Technician {
  id: string;
  businessId?: string;
  name: string;
  avatar?: string;
  phone: string;
  email: string;
  rating: number;
  totalJobs: number;
  availability?: boolean;
  skills?: string[];
  certifications?: string[];
  yearsExperience?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Job {
  id: string;
  businessId?: string;
  customerId: string;
  customer: Customer;
  technicianId?: string;
  technician?: Technician;
  status: JobStatus;
  type: JobType;
  scheduledDate: Date;
  scheduledTime: string;
  duration: number;
  address: string;
  city?: string;
  state?: string;
  zipCode?: string;
  price: number;
  notes?: string;
  specialInstructions?: string;
  clockInTime?: Date;
  clockOutTime?: Date;
  beforePhotos?: string[];
  afterPhotos?: string[];
  clientSignature?: string;
  lineItems?: LineItem[];
  isRecurring?: boolean;
  recurringPattern?: RecurringPattern;
  invoiceId?: string;
  nextOccurrence?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface RecurringPattern {
  frequency: 'weekly' | 'biweekly' | 'monthly';
  dayOfWeek?: number;
  dayOfMonth?: number;
  endDate?: Date;
  occurrences?: number;
}

export interface Quote {
  id: string;
  businessId?: string;
  customerId: string;
  customer: Customer;
  status: QuoteStatus;
  items: LineItem[];
  subtotal: number;
  tax?: number;
  total: number;
  validUntil: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  sentAt?: Date;
  viewedAt?: Date;
  acceptedAt?: Date;
}

export interface Invoice {
  id: string;
  businessId?: string;
  customerId: string;
  customer: Customer;
  jobId?: string;
  status: InvoiceStatus;
  invoiceNumber: string;
  items: LineItem[];
  subtotal: number;
  tax?: number;
  discount?: number;
  total: number;
  dueDate: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  sentAt?: Date;
  viewedAt?: Date;
  paidAt?: Date;
  paymentMethod?: PaymentMethod;
}

export interface Payment {
  id: string;
  businessId?: string;
  invoiceId: string;
  customerId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Business {
  id: string;
  ownerId: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  logo?: string;
  website?: string;
  description?: string;
  totalCustomers: number;
  totalTechnicians: number;
  monthlyRevenue: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
