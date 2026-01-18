// API Service Layer
// Frontend-only implementation using local state
// This will be replaced with real API calls once backend is ready

import { ENV } from '@/constants/env';
import {
  ApiResponse,
  PaginatedResponse,
  Job,
  Customer,
  Invoice,
  Quote,
  Payment,
  User,
} from '@/types';

class ApiService {
  // For now, all data is stored locally in memory
  // In production, this will call real backend endpoints

  private jobs: Job[] = [];
  private customers: Customer[] = [];
  private invoices: Invoice[] = [];
  private quotes: Quote[] = [];
  private payments: Payment[] = [];

  // Simulate network delay
  private async delay(ms: number = 300): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  // Jobs endpoints
  async getJobs(page?: number, limit?: number): Promise<ApiResponse<PaginatedResponse<Job>>> {
    await this.delay();
    const start = ((page || 1) - 1) * (limit || 20);
    const end = start + (limit || 20);
    return {
      success: true,
      data: {
        items: this.jobs.slice(start, end),
        total: this.jobs.length,
        page: page || 1,
        limit: limit || 20,
        totalPages: Math.ceil(this.jobs.length / (limit || 20)),
      },
    };
  }

  async getJob(jobId: string): Promise<ApiResponse<Job>> {
    await this.delay();
    const job = this.jobs.find((j) => j.id === jobId);
    if (!job) {
      return {
        success: false,
        error: 'Job not found',
      };
    }
    return { success: true, data: job };
  }

  async createJob(job: Partial<Job>): Promise<ApiResponse<Job>> {
    await this.delay();
    const newJob = {
      ...job,
      id: `job-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Job;
    this.jobs.push(newJob);
    return { success: true, data: newJob };
  }

  async updateJob(jobId: string, updates: Partial<Job>): Promise<ApiResponse<Job>> {
    await this.delay();
    const index = this.jobs.findIndex((j) => j.id === jobId);
    if (index === -1) {
      return { success: false, error: 'Job not found' };
    }
    const updated = { ...this.jobs[index], ...updates, updatedAt: new Date() };
    this.jobs[index] = updated;
    return { success: true, data: updated };
  }

  async deleteJob(jobId: string): Promise<ApiResponse<void>> {
    await this.delay();
    const index = this.jobs.findIndex((j) => j.id === jobId);
    if (index === -1) {
      return { success: false, error: 'Job not found' };
    }
    this.jobs.splice(index, 1);
    return { success: true };
  }

  // Customers endpoints
  async getCustomers(): Promise<ApiResponse<Customer[]>> {
    await this.delay();
    return { success: true, data: this.customers };
  }

  async getCustomer(customerId: string): Promise<ApiResponse<Customer>> {
    await this.delay();
    const customer = this.customers.find((c) => c.id === customerId);
    if (!customer) {
      return { success: false, error: 'Customer not found' };
    }
    return { success: true, data: customer };
  }

  async createCustomer(customer: Partial<Customer>): Promise<ApiResponse<Customer>> {
    await this.delay();
    const newCustomer = {
      ...customer,
      id: `cust-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Customer;
    this.customers.push(newCustomer);
    return { success: true, data: newCustomer };
  }

  async updateCustomer(customerId: string, updates: Partial<Customer>): Promise<ApiResponse<Customer>> {
    await this.delay();
    const index = this.customers.findIndex((c) => c.id === customerId);
    if (index === -1) {
      return { success: false, error: 'Customer not found' };
    }
    const updated = { ...this.customers[index], ...updates, updatedAt: new Date() };
    this.customers[index] = updated;
    return { success: true, data: updated };
  }

  // Invoices endpoints
  async getInvoices(): Promise<ApiResponse<Invoice[]>> {
    await this.delay();
    return { success: true, data: this.invoices };
  }

  async getInvoice(invoiceId: string): Promise<ApiResponse<Invoice>> {
    await this.delay();
    const invoice = this.invoices.find((i) => i.id === invoiceId);
    if (!invoice) {
      return { success: false, error: 'Invoice not found' };
    }
    return { success: true, data: invoice };
  }

  async createInvoice(invoice: Partial<Invoice>): Promise<ApiResponse<Invoice>> {
    await this.delay();
    const newInvoice = {
      ...invoice,
      id: `inv-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Invoice;
    this.invoices.push(newInvoice);
    return { success: true, data: newInvoice };
  }

  async updateInvoice(invoiceId: string, updates: Partial<Invoice>): Promise<ApiResponse<Invoice>> {
    await this.delay();
    const index = this.invoices.findIndex((i) => i.id === invoiceId);
    if (index === -1) {
      return { success: false, error: 'Invoice not found' };
    }
    const updated = { ...this.invoices[index], ...updates, updatedAt: new Date() };
    this.invoices[index] = updated;
    return { success: true, data: updated };
  }

  async sendInvoice(invoiceId: string): Promise<ApiResponse<Invoice>> {
    await this.delay();
    return this.updateInvoice(invoiceId, { status: 'sent', sentAt: new Date() });
  }

  // Quotes endpoints
  async getQuotes(): Promise<ApiResponse<Quote[]>> {
    await this.delay();
    return { success: true, data: this.quotes };
  }

  async getQuote(quoteId: string): Promise<ApiResponse<Quote>> {
    await this.delay();
    const quote = this.quotes.find((q) => q.id === quoteId);
    if (!quote) {
      return { success: false, error: 'Quote not found' };
    }
    return { success: true, data: quote };
  }

  async createQuote(quote: Partial<Quote>): Promise<ApiResponse<Quote>> {
    await this.delay();
    const newQuote = {
      ...quote,
      id: `qt-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Quote;
    this.quotes.push(newQuote);
    return { success: true, data: newQuote };
  }

  async updateQuote(quoteId: string, updates: Partial<Quote>): Promise<ApiResponse<Quote>> {
    await this.delay();
    const index = this.quotes.findIndex((q) => q.id === quoteId);
    if (index === -1) {
      return { success: false, error: 'Quote not found' };
    }
    const updated = { ...this.quotes[index], ...updates, updatedAt: new Date() };
    this.quotes[index] = updated;
    return { success: true, data: updated };
  }

  async sendQuote(quoteId: string): Promise<ApiResponse<Quote>> {
    await this.delay();
    return this.updateQuote(quoteId, { status: 'sent', sentAt: new Date() });
  }

  async acceptQuote(quoteId: string): Promise<ApiResponse<Quote>> {
    await this.delay();
    return this.updateQuote(quoteId, { status: 'accepted', acceptedAt: new Date() });
  }

  // Payments endpoints
  async processPayment(payment: Partial<Payment>): Promise<ApiResponse<Payment>> {
    await this.delay();
    const newPayment = {
      ...payment,
      id: `pay-${Date.now()}`,
      status: 'completed',
      createdAt: new Date(),
      updatedAt: new Date(),
    } as Payment;
    this.payments.push(newPayment);
    return { success: true, data: newPayment };
  }

  async getPayments(invoiceId?: string): Promise<ApiResponse<Payment[]>> {
    await this.delay();
    const filtered = invoiceId
      ? this.payments.filter((p) => p.invoiceId === invoiceId)
      : this.payments;
    return { success: true, data: filtered };
  }

  // Authentication endpoints (local only for now)
  async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    await this.delay();
    // Mock authentication - in production, verify with backend
    const mockUser: User = {
      id: 'user-1',
      email,
      firstName: 'Brenda',
      lastName: 'Parker',
      phone: '(555) 123-4567',
      role: 'owner',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const token = `mock-jwt-token-${Date.now()}`;
    return { success: true, data: { user: mockUser, token } };
  }

  async register(
    user: Partial<User>,
    password: string
  ): Promise<ApiResponse<{ user: User; token: string }>> {
    await this.delay();
    const newUser: User = {
      ...user,
      id: `user-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    } as User;
    const token = `mock-jwt-token-${Date.now()}`;
    return { success: true, data: { user: newUser, token } };
  }

  async logout(): Promise<ApiResponse<void>> {
    await this.delay();
    return { success: true };
  }

  // Analytics endpoints
  async getDashboardStats(): Promise<ApiResponse<any>> {
    await this.delay();
    return {
      success: true,
      data: {
        totalCustomers: this.customers.length,
        totalJobs: this.jobs.length,
        totalRevenue: 0,
        thisMonthRevenue: 0,
      },
    };
  }

  async getRevenueReport(startDate: Date, endDate: Date): Promise<ApiResponse<any>> {
    await this.delay();
    return {
      success: true,
      data: {
        period: { startDate, endDate },
        revenue: 0,
        jobsCompleted: 0,
      },
    };
  }
}

export const apiService = new ApiService();
