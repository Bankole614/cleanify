import { Quote } from '@/types';
import { mockCustomers } from './customers';
import { addDays } from 'date-fns';

export const mockQuotes: Quote[] = [
  {
    id: '1',
    customerId: '4',
    customer: mockCustomers[3],
    status: 'accepted',
    items: [
      {
        id: '1',
        description: 'Deep Cleaning Service',
        quantity: 1,
        unitPrice: 350,
        total: 350,
      },
    ],
    subtotal: 350,
    tax: 24.5,
    total: 374.5,
    validUntil: addDays(new Date(), 30),
    notes: 'This quote is valid for 30 days',
    createdAt: new Date(2026, 0, 10),
    updatedAt: new Date(2026, 0, 12),
    sentAt: new Date(2026, 0, 10),
    viewedAt: new Date(2026, 0, 10),
    acceptedAt: new Date(2026, 0, 12),
  },
  {
    id: '2',
    customerId: '5',
    customer: mockCustomers[4],
    status: 'sent',
    items: [
      {
        id: '1',
        description: 'Move-Out Cleaning',
        quantity: 1,
        unitPrice: 400,
        total: 400,
      },
    ],
    subtotal: 400,
    tax: 28,
    total: 428,
    validUntil: addDays(new Date(), 14),
    notes: 'Includes all rooms and common areas',
    createdAt: new Date(2026, 0, 16),
    updatedAt: new Date(2026, 0, 16),
    sentAt: new Date(2026, 0, 16),
  },
];
