import createContextHook from '@nkzw/create-context-hook';
import { useState, useMemo, useCallback } from 'react';
import { Job, Customer, Technician, Invoice, Quote, Payment, User } from '@/types';
import { mockJobs } from '@/mocks/jobs';
import { mockCustomers } from '@/mocks/customers';
import { mockTechnicians } from '@/mocks/technicians';
import { mockInvoices } from '@/mocks/invoices';
import { mockQuotes } from '@/mocks/quotes';
import { isToday, isFuture } from 'date-fns';

export const [AppProvider, useApp] = createContextHook(() => {
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [technicians] = useState<Technician[]>(mockTechnicians);
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [quotes, setQuotes] = useState<Quote[]>(mockQuotes);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Job related selectors
  const todayJobs = useMemo(() => 
    jobs.filter(job => isToday(job.scheduledDate)),
    [jobs]
  );

  const upcomingJobs = useMemo(() => 
    jobs.filter(job => isFuture(job.scheduledDate) && !isToday(job.scheduledDate)),
    [jobs]
  );

  const completedJobs = useMemo(() => 
    jobs.filter(job => job.status === 'completed'),
    [jobs]
  );

  // Financial selectors
  const totalRevenue = useMemo(() =>
    completedJobs.reduce((sum, job) => sum + job.price, 0),
    [completedJobs]
  );

  const paidInvoices = useMemo(() =>
    invoices.filter(inv => inv.status === 'paid'),
    [invoices]
  );

  const overduInvoices = useMemo(() =>
    invoices.filter(inv => inv.status === 'overdue'),
    [invoices]
  );

  const totalOutstanding = useMemo(() =>
    invoices
      .filter(inv => inv.status === 'sent' || inv.status === 'viewed' || inv.status === 'overdue')
      .reduce((sum, inv) => sum + inv.total, 0),
    [invoices]
  );

  // Job operations
  const addJob = useCallback((job: Job) => {
    setJobs(prev => [...prev, job]);
  }, []);

  const updateJob = useCallback((jobId: string, updates: Partial<Job>) => {
    setJobs(prev => prev.map(job => 
      job.id === jobId ? { ...job, ...updates } : job
    ));
  }, []);

  const deleteJob = useCallback((jobId: string) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
  }, []);

  // Customer operations
  const addCustomer = useCallback((customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
  }, []);

  const updateCustomer = useCallback((customerId: string, updates: Partial<Customer>) => {
    setCustomers(prev => prev.map(customer => 
      customer.id === customerId ? { ...customer, ...updates } : customer
    ));
  }, []);

  const deleteCustomer = useCallback((customerId: string) => {
    setCustomers(prev => prev.filter(customer => customer.id !== customerId));
  }, []);

  // Invoice operations
  const addInvoice = useCallback((invoice: Invoice) => {
    setInvoices(prev => [...prev, invoice]);
  }, []);

  const updateInvoice = useCallback((invoiceId: string, updates: Partial<Invoice>) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === invoiceId ? { ...inv, ...updates } : inv
    ));
  }, []);

  const deleteInvoice = useCallback((invoiceId: string) => {
    setInvoices(prev => prev.filter(inv => inv.id !== invoiceId));
  }, []);

  // Quote operations
  const addQuote = useCallback((quote: Quote) => {
    setQuotes(prev => [...prev, quote]);
  }, []);

  const updateQuote = useCallback((quoteId: string, updates: Partial<Quote>) => {
    setQuotes(prev => prev.map(q => 
      q.id === quoteId ? { ...q, ...updates } : q
    ));
  }, []);

  const deleteQuote = useCallback((quoteId: string) => {
    setQuotes(prev => prev.filter(q => q.id !== quoteId));
  }, []);

  // Payment operations
  const addPayment = useCallback((payment: Payment) => {
    setPayments(prev => [...prev, payment]);
    // Update invoice status
    const invoice = invoices.find(inv => inv.id === payment.invoiceId);
    if (invoice) {
      const paidAmount = payments
        .filter(p => p.invoiceId === payment.invoiceId)
        .reduce((sum, p) => sum + p.amount, 0) + payment.amount;
      
      const newStatus = paidAmount >= invoice.total ? 'paid' : 'partial';
      updateInvoice(payment.invoiceId, { status: newStatus as any });
    }
  }, [invoices, payments, updateInvoice]);

  const getInvoicesByCustomer = useCallback((customerId: string): Invoice[] => {
    return invoices.filter(inv => inv.customerId === customerId);
  }, [invoices]);

  const getQuotesByCustomer = useCallback((customerId: string): Quote[] => {
    return quotes.filter(q => q.customerId === customerId);
  }, [quotes]);

  const getJobsByCustomer = useCallback((customerId: string): Job[] => {
    return jobs.filter(job => job.customerId === customerId);
  }, [jobs]);

  const getJobsByTechnician = useCallback((technicianId: string): Job[] => {
    return jobs.filter(job => job.technicianId === technicianId);
  }, [jobs]);

  return {
    // Jobs
    jobs,
    todayJobs,
    upcomingJobs,
    completedJobs,
    addJob,
    updateJob,
    deleteJob,
    getJobsByCustomer,
    getJobsByTechnician,

    // Customers
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,

    // Technicians
    technicians,

    // Invoices
    invoices,
    paidInvoices,
    overduInvoices,
    totalOutstanding,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    getInvoicesByCustomer,

    // Quotes
    quotes,
    addQuote,
    updateQuote,
    deleteQuote,
    getQuotesByCustomer,

    // Payments
    payments,
    addPayment,

    // Financial
    totalRevenue,

    // User
    currentUser,
    setCurrentUser,
  };
});
