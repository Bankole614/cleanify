# Cleanify Pro - Frontend Setup

## Quick Start

### Prerequisites
- Node.js 18+ 
- Bun package manager
- Expo CLI

### Installation

```bash
# Install dependencies
bun install

# Start development server
bun run start

# In another terminal, open web preview
bun run start-web
```

## Project Structure

```
cleanify/
├── app/                          # Expo Router (File-based routing)
│   ├── _layout.tsx              # Root layout with provider
│   ├── (tabs)/                  # Tab-based navigation
│   │   ├── index.tsx            # Dashboard
│   │   ├── jobs.tsx             # Jobs management
│   │   ├── customers.tsx        # Customers
│   │   ├── profile.tsx          # Profile & settings
│   │   └── _layout.tsx          # Tab layout
│   ├── invoices.tsx             # Invoices list
│   ├── quotes.tsx               # Quotes list
│   ├── add-job.tsx              # Create job
│   ├── technician.tsx           # Technician view
│   └── modal.tsx                # Modal screens
│
├── contexts/                     # React Context for state
│   └── AppContext.tsx           # Global app state (jobs, invoices, etc.)
│
├── services/                     # Business logic layer
│   ├── api.ts                  # Frontend-only API (mocks data)
│   ├── auth.ts                 # Authentication
│   ├── payment.ts              # Payment processing
│   └── notification.ts         # Notifications
│
├── utils/                        # Helper functions
│   ├── validators.ts           # Input validation
│   └── helpers.ts              # Formatting, calculations
│
├── constants/                    # App configuration
│   ├── colors.ts               # Color palette
│   └── env.ts                  # Environment variables
│
├── types/                        # TypeScript definitions
│   └── index.ts                # All app types
│
├── mocks/                        # Mock data
│   ├── jobs.ts
│   ├── customers.ts
│   ├── technicians.ts
│   ├── invoices.ts
│   └── quotes.ts
│
└── assets/                       # Images, fonts, etc.
```

## Key Features

### ✅ Implemented

1. **Dashboard** - Overview of jobs, revenue, and status
2. **Job Management** - View, create, and manage cleaning jobs
3. **Customer Management** - Manage customer information and history
4. **Invoice Management** - Create and track invoices
5. **Quote Management** - Create and send quotes
6. **Technician Mode** - View for technicians to see their jobs
7. **State Management** - Global AppContext for data management
8. **Validation** - Comprehensive input validation
9. **Services Layer** - Organized business logic (API, Auth, Payment, Notifications)
10. **Type Safety** - Full TypeScript implementation

### 📋 Ready for Implementation

1. **Invoice Detail & Creation** - Full invoice workflow
2. **Quote Detail & Creation** - Complete quote management
3. **Payment Processing** - Integration with Stripe/ACH
4. **Recurring Jobs** - Scheduling system for recurring cleanings
5. **GPS Tracking** - Real-time technician location
6. **Photo Upload** - Before/after photos for jobs
7. **Digital Signatures** - Customer signature capture
8. **Notifications** - SMS and email reminders
9. **Review Automation** - Auto-request reviews after completion
10. **Analytics** - Revenue reports and analytics

## Data Flow

```
UI Components
    ↓
useApp() Hook (AppContext)
    ↓
State Management (jobs, invoices, etc.)
    ↓
Services (api, auth, payment, notification)
    ↓
Local Storage / Mock Data
```

## Using the Global State

```typescript
import { useApp } from '@/contexts/AppContext';

export default function MyComponent() {
  const { 
    // Jobs
    jobs, 
    todayJobs, 
    addJob, 
    updateJob,
    
    // Invoices
    invoices, 
    addInvoice,
    
    // Customers
    customers,
    
    // Selectors
    totalRevenue,
    paidInvoices,
    totalOutstanding,
  } = useApp();

  // Use data in your component
  return (
    <View>
      <Text>Jobs Today: {todayJobs.length}</Text>
      <Text>Total Revenue: ${totalRevenue}</Text>
    </View>
  );
}
```

## Forms & Validation

```typescript
import { validateJob, validateInvoice } from '@/utils/validators';

const errors = validateJob(jobData);
if (errors.length > 0) {
  // Show errors
  console.error(errors);
} else {
  addJob(jobData);
}
```

## Helpers & Utilities

```typescript
import { 
  formatCurrency, 
  formatDuration, 
  getStatusColor,
  generateInvoiceNumber,
  calculateLineItemsTotal,
  formatAddress,
} from '@/utils/helpers';

formatCurrency(150); // "$150.00"
formatDuration(90); // "1h 30m"
generateInvoiceNumber('BRE', 5); // "INV-BRE-202601-0005"
```

## Adding Mock Data

To modify mock data for testing:

```typescript
// mocks/jobs.ts
export const mockJobs: Job[] = [
  {
    id: '1',
    customerId: '1',
    // ... other fields
  },
  // Add more mock jobs
];
```

## Navigation

The app uses Expo Router for file-based routing:

```typescript
import { useRouter } from 'expo-router';

const router = useRouter();

// Navigate to a screen
router.push('/invoices');

// Navigate with params
router.push({
  pathname: '/invoice-detail',
  params: { invoiceId: '123' }
});

// Go back
router.back();
```

## Environment Configuration

Update `constants/env.ts` with your configuration:

```typescript
export const ENV = {
  API_BASE_URL: 'https://api.cleanifypro.com',
  STRIPE_PUBLIC_KEY: 'pk_test_YOUR_KEY',
  TWILIO_ACCOUNT_SID: 'your_sid',
  // ... more config
};
```

## Services

### API Service
Frontend-only implementation. When backend is ready, uncomment the network calls.

```typescript
import { apiService } from '@/services/api';

const response = await apiService.createInvoice(invoiceData);
```

### Auth Service
Uses AsyncStorage for local authentication.

```typescript
import { authService } from '@/services/auth';

await authService.login(email, password);
const user = authService.getCurrentUser();
await authService.logout();
```

### Payment Service
Placeholder for payment processing (Stripe, ACH).

```typescript
import { paymentService } from '@/services/payment';

const result = await paymentService.processStripePayment(
  amount,
  'USD',
  paymentMethodId
);
```

### Notification Service
Queues notifications (SMS, Email, Push).

```typescript
import { notificationService } from '@/services/notification';

await notificationService.sendJobCompletionNotification(job);
await notificationService.sendReviewRequest(job, reviewUrl);
```

## Common Tasks

### Create a New Screen

1. Create file in `app/` folder: `app/my-screen.tsx`
2. Use `useApp()` for state
3. Use navigation with `useRouter()`

```typescript
import { useRouter } from 'expo-router';
import { useApp } from '@/contexts/AppContext';

export default function MyScreen() {
  const router = useRouter();
  const { jobs } = useApp();

  return (
    <View>
      {jobs.map(job => (
        <TouchableOpacity key={job.id} onPress={() => router.push(`/job/${job.id}`)}>
          <Text>{job.type}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
```

### Create a New Type

Add to `types/index.ts`:

```typescript
export interface MyType {
  id: string;
  name: string;
  // ... fields
}
```

### Create a New Validator

Add to `utils/validators.ts`:

```typescript
export const validateMyType = (data: Partial<MyType>): string[] => {
  const errors: string[] = [];
  if (!data.name) errors.push('Name is required');
  return errors;
};
```

## Testing

```bash
# Lint check
bun run lint

# Type check (if installed)
bun run tsc --noEmit
```

## Building for Production

### iOS
```bash
bun run start -- --ios
```

### Android
```bash
bun run start -- --android
```

### Web
```bash
bun run start-web
```

## Next Steps

1. **Build out detail screens** (Invoice, Quote, Job details)
2. **Add form screens** (Create/Edit for jobs, invoices, quotes)
3. **Implement photo upload** (use expo-image-picker)
4. **Add GPS tracking** (use expo-location)
5. **Create client portal** (web version)
6. **Set up backend API** (Node/Express, Python, etc.)
7. **Integrate payment gateway** (Stripe, Square)
8. **Add push notifications** (Expo Notifications, Firebase)
9. **Implement email/SMS** (SendGrid, Twilio)

## Troubleshooting

### Module not found errors
```bash
bun install
```

### Clear cache
```bash
bun run expo prebuild --clean
```

### Port already in use
```bash
bun run start -- --port 19001
```

## Support

For questions or issues, refer to:
- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- Type definitions in `types/index.ts`
- Service implementations in `services/`

## PRD Alignment

This frontend implements features from the Cleanify Pro PRD v1.0:

- ✅ Intelligent Scheduling & Calendar
- ✅ Customer & Job Management (CRM)
- ✅ Quote & Invoice Management
- ✅ Technician Mobile App (basic)
- ✅ Automated Notifications (service layer ready)
- ✅ Review Generation (service layer ready)
- 📋 Payment Processing (frontend ready, backend needed)
- 📋 GPS Tracking (ready to implement)
- 📋 Photo Upload (ready to implement)

## License

[Your License]
