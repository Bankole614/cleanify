# Cleanify Pro - Production Setup Guide

## Overview
This document provides comprehensive instructions to set up and deploy Cleanify Pro for production.

## Prerequisites

- Node.js 18+ and Bun package manager
- Expo CLI (`bunx expo@latest`)
- iOS Simulator (for macOS) or Android Emulator
- Git for version control

## Project Structure

```
cleanify/
├── app/                      # App routing (Expo Router)
│   ├── _layout.tsx          # Root layout with providers
│   ├── (tabs)/              # Tab navigation
│   │   ├── _layout.tsx
│   │   ├── index.tsx        # Dashboard
│   │   ├── jobs.tsx         # Jobs management
│   │   ├── customers.tsx    # Customers management
│   │   └── profile.tsx      # User profile
│   ├── add-job.tsx          # Add job flow
│   ├── technician.tsx       # Technician mode
│   └── modal.tsx            # Modal screens
├── contexts/                 # React contexts
│   └── AppContext.tsx       # Global app state
├── services/                 # Service layer
│   ├── api.ts              # API integration
│   ├── auth.ts             # Authentication
│   ├── notification.ts     # Notifications
│   └── payment.ts          # Payment processing
├── utils/                    # Utility functions
│   ├── validators.ts       # Input validation
│   └── helpers.ts          # Helper functions
├── constants/               # App constants
│   ├── colors.ts           # Color scheme
│   └── env.ts              # Environment config
├── types/                   # TypeScript types
│   └── index.ts            # All type definitions
├── mocks/                   # Mock data for development
│   ├── jobs.ts
│   ├── customers.ts
│   ├── technicians.ts
│   ├── invoices.ts
│   └── quotes.ts
└── assets/                  # Images and other assets
```

## Installation

```bash
# 1. Install dependencies
bun install

# 2. Install native dependencies (if needed)
bunx expo install

# 3. Start development server
bun run start

# 4. On another terminal, open in browser
bun run start-web
```

## Environment Setup

### Development Environment

Create a `.env.local` file (not committed to git):

```
EXPO_PUBLIC_API_URL=http://localhost:3001
EXPO_PUBLIC_STRIPE_KEY=pk_test_YOUR_TEST_KEY
EXPO_PUBLIC_TWILIO_SID=your_twilio_sid
EXPO_PUBLIC_TWILIO_TOKEN=your_twilio_token
```

### Production Environment

The app uses the constants in `constants/env.ts`. Update API URLs before building:

```typescript
// constants/env.ts
API_BASE_URL: 'https://api.cleanifypro.com' // Production API
```

## Key Features Implemented

### ✅ Completed
- [x] Core job and customer management
- [x] Type-safe TypeScript implementation
- [x] AppContext state management
- [x] Validation utilities
- [x] Helper functions (formatting, calculations)
- [x] API service layer structure
- [x] Authentication service
- [x] Payment service integration
- [x] Notification service
- [x] Mock data for testing

### 📋 In Progress / TODO
- [ ] Invoice and Quote management screens
- [ ] Recurring job scheduling
- [ ] GPS tracking for technicians
- [ ] Photo upload functionality
- [ ] Digital signatures
- [ ] Client portal (web)
- [ ] Email notifications integration
- [ ] SMS notifications (Twilio)
- [ ] Google/Facebook review integration
- [ ] Advanced analytics and reporting
- [ ] Push notifications
- [ ] Offline support
- [ ] Real backend integration

## API Integration

### Authentication Flow

```typescript
import { authService } from '@/services/auth';

// Login
const { user, token } = await authService.login(email, password);

// Register
const { user, token } = await authService.register(
  firstName,
  lastName,
  email,
  phone,
  password
);

// Logout
await authService.logout();

// Check auth status
const isAuthenticated = authService.isAuthenticated();
```

### Creating Jobs and Invoices

```typescript
import { useApp } from '@/contexts/AppContext';
import { validateJob, validateInvoice } from '@/utils/validators';

const { addJob, addInvoice } = useApp();

// Validate before creating
const errors = validateJob(jobData);
if (errors.length === 0) {
  addJob(jobData);
}
```

### Payment Processing

```typescript
import { paymentService } from '@/services/payment';

// Process Stripe payment
const result = await paymentService.processStripePayment(
  amount,
  'USD',
  paymentMethodId
);

if (result.success) {
  // Payment successful
  console.log(result.transactionId);
}
```

## Building for Production

### iOS Build

```bash
# Create development build
bunx eas build --platform ios --profile preview

# Create production build
bunx eas build --platform ios --profile production

# Build locally (requires XCode)
bun run start -- --ios
```

### Android Build

```bash
# Create development build
bunx eas build --platform android --profile preview

# Create production build
bunx eas build --platform android --profile production

# Build locally (requires Android Studio)
bun run start -- --android
```

### Web Deployment

```bash
# Build for web
bunx expo export --platform web

# Deploy to Vercel
vercel deploy --prod

# Deploy to Netlify
netlify deploy --prod --dir dist
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  phone VARCHAR,
  firstName VARCHAR,
  lastName VARCHAR,
  role ENUM('owner', 'manager', 'technician', 'client'),
  businessId UUID,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### Customers Table
```sql
CREATE TABLE customers (
  id UUID PRIMARY KEY,
  businessId UUID,
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE,
  phone VARCHAR,
  address VARCHAR,
  serviceFrequency ENUM('weekly', 'biweekly', 'monthly', 'one-time'),
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
  id UUID PRIMARY KEY,
  businessId UUID,
  customerId UUID,
  technicianId UUID,
  status ENUM('scheduled', 'in-progress', 'completed', 'cancelled'),
  type ENUM('residential', 'commercial', 'deep-clean', 'move-out'),
  scheduledDate DATE,
  scheduledTime VARCHAR,
  duration INT,
  price DECIMAL,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

### Invoices Table
```sql
CREATE TABLE invoices (
  id UUID PRIMARY KEY,
  businessId UUID,
  customerId UUID,
  jobId UUID,
  status ENUM('draft', 'sent', 'paid', 'overdue'),
  invoiceNumber VARCHAR UNIQUE,
  total DECIMAL,
  dueDate DATE,
  createdAt TIMESTAMP,
  updatedAt TIMESTAMP
);
```

## Security Considerations

1. **API Keys**: Store in environment variables, never commit to git
2. **Authentication**: Implement JWT tokens with refresh mechanism
3. **Payment Data**: Never store full card details, use Stripe tokenization
4. **Data Encryption**: Encrypt sensitive data in transit and at rest
5. **Role-Based Access**: Implement proper RBAC in backend
6. **Input Validation**: Always validate on both client and server
7. **CORS**: Configure proper CORS headers for API

## Testing

```bash
# Run linter
bun run lint

# Run type check
bun run tsc --noEmit
```

## Monitoring & Analytics

1. **Sentry**: Error tracking and monitoring
2. **LogRocket**: Session replay and debugging
3. **Google Analytics**: User behavior tracking
4. **Mixpanel**: Custom event tracking

## Support & Resources

- Documentation: See individual service files
- API Docs: `services/api.ts`
- Type Definitions: `types/index.ts`
- Utilities: `utils/helpers.ts` and `utils/validators.ts`

## Common Issues

### Module not found errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules bun.lock
bun install
```

### Build fails
```bash
# Clear Expo cache
bunx expo prebuild --clean
```

### Port conflicts
```bash
# Use different port
bun run start -- --port 19000
```

## Next Steps for Production

1. **Backend API**: Implement backend using Node.js/Express, Python/Django, or similar
2. **Database**: Set up PostgreSQL or MongoDB
3. **Authentication**: Implement JWT with refresh tokens
4. **Payment Gateway**: Complete Stripe integration
5. **Notifications**: Set up Twilio and SendGrid
6. **Hosting**: Deploy backend and frontend
7. **Monitoring**: Set up error tracking and analytics
8. **Testing**: Add unit and integration tests
9. **CI/CD**: Configure GitHub Actions or similar

## License

[Your License Here]

## Contact

For support, contact: support@cleanifypro.com
