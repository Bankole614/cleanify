# Cleanify Pro - Configuration & Integration Examples

## Frontend Configuration

### Environment Variables (.env.local)

For development, create a `.env.local` file (don't commit to git):

```bash
# API Configuration
EXPO_PUBLIC_API_URL=http://localhost:3001
EXPO_PUBLIC_API_VERSION=v1

# Stripe (Payment Processing)
EXPO_PUBLIC_STRIPE_KEY=pk_test_YOUR_TEST_PUBLISHABLE_KEY

# Twilio (SMS Notifications)
EXPO_PUBLIC_TWILIO_SID=your_twilio_account_sid
EXPO_PUBLIC_TWILIO_TOKEN=your_twilio_auth_token

# Feature Flags
EXPO_PUBLIC_ENABLE_PAYMENTS=true
EXPO_PUBLIC_ENABLE_NOTIFICATIONS=true
```

### App Configuration (constants/env.ts)

```typescript
export const ENV = {
  // API Configuration
  API_BASE_URL: 'https://api.cleanifypro.com',
  API_VERSION: 'v1',
  
  // Auth
  AUTH_TIMEOUT: 30000, // 30 seconds
  TOKEN_REFRESH_THRESHOLD: 300000, // 5 minutes
  
  // Payment Processing
  STRIPE_PUBLIC_KEY: '',
  
  // SMS/Notifications
  TWILIO_ACCOUNT_SID: '',
  
  // Feature Flags
  FEATURES: {
    ENABLE_PAYMENTS: true,
    ENABLE_SMS_NOTIFICATIONS: true,
    ENABLE_EMAIL_NOTIFICATIONS: true,
    ENABLE_GOOGLE_REVIEWS: true,
    ENABLE_PHOTO_UPLOADS: true,
    ENABLE_GPS_TRACKING: true,
    ENABLE_DIGITAL_SIGNATURES: true,
  },
};
```

---

## Integrations Ready

### 1. Stripe Payment Integration

**Status:** ✅ Service ready, needs backend

Frontend service already created at `services/payment.ts`

**To implement:**

1. **Backend Setup**
```javascript
// Your backend (Node.js example)
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/payments/stripe', async (req, res) => {
  const { amount, currency, paymentMethodId } = req.body;
  
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // cents
      currency,
      payment_method: paymentMethodId,
      confirm: true,
    });
    
    res.json({ 
      success: true, 
      transactionId: paymentIntent.id 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

2. **Frontend Usage**
```typescript
import { paymentService } from '@/services/payment';

const result = await paymentService.processStripePayment(
  100, // $100
  'USD',
  paymentMethodId
);

if (result.success) {
  // Payment successful
  updateInvoice(invoiceId, { status: 'paid' });
}
```

3. **Add Stripe SDK**
```bash
# Frontend
expo install @stripe/stripe-react-native
expo install react-native-url-polyfill
```

### 2. Twilio SMS Integration

**Status:** ✅ Service ready, needs backend

**To implement:**

1. **Backend Setup**
```javascript
// Your backend (Node.js example)
const twilio = require('twilio');
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

app.post('/api/notifications/sms', async (req, res) => {
  const { phoneNumber, message } = req.body;
  
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: phoneNumber,
    });
    
    res.json({ 
      success: true, 
      sid: result.sid 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

2. **Frontend Usage**
```typescript
import { notificationService } from '@/services/notification';

await notificationService.sendCustomerReminder(job, 1); // 1 hour before
await notificationService.sendJobCompletionNotification(job);
```

### 3. SendGrid Email Integration

**Status:** ✅ Service ready, needs backend

**To implement:**

1. **Backend Setup**
```javascript
// Your backend
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.post('/api/notifications/email', async (req, res) => {
  const { to, subject, html } = req.body;
  
  try {
    await sgMail.send({
      to,
      from: process.env.SENDGRID_FROM_EMAIL,
      subject,
      html,
    });
    
    res.json({ success: true });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

2. **Frontend Usage**
```typescript
await notificationService.sendInvoiceReminder(
  customer,
  invoiceNumber,
  dueDate
);
```

### 4. Cloud Storage (Photos & Documents)

**Status:** 📋 Ready for implementation

**To implement with AWS S3:**

1. **Backend Setup**
```javascript
const AWS = require('aws-sdk');
const s3 = new AWS.S3();

app.post('/api/upload', async (req, res) => {
  const { fileName, fileContent, fileType } = req.body;
  
  const params = {
    Bucket: process.env.AWS_S3_BUCKET,
    Key: `uploads/${Date.now()}-${fileName}`,
    Body: fileContent,
    ContentType: fileType,
  };
  
  try {
    const result = await s3.upload(params).promise();
    res.json({ url: result.Location });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

2. **Frontend Usage**
```typescript
import * as ImagePicker from 'expo-image-picker';

const pickImage = async () => {
  let result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
  });

  if (!result.canceled) {
    const uri = result.assets[0].uri;
    // Upload to backend
    const formData = new FormData();
    formData.append('file', {
      uri,
      type: 'image/jpeg',
      name: 'photo.jpg',
    });
    
    const response = await fetch('https://api.cleanifypro.com/api/upload', {
      method: 'POST',
      body: formData,
    });
  }
};
```

### 5. Google Places API (Address Autocomplete)

**Status:** 📋 Ready for implementation

1. **Frontend Setup**
```typescript
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

export const AddressInput = () => {
  return (
    <GooglePlacesAutocomplete
      placeholder='Search address'
      minLength={2}
      autoFocus={false}
      returnKeyType={'search'}
      listViewDisplayed='auto'
      fetchDetails={true}
      onPress={(data, details = null) => {
        console.log('Address selected:', details?.formatted_address);
      }}
      query={{
        key: 'YOUR_GOOGLE_API_KEY',
        language: 'en',
        components: 'country:us',
      }}
    />
  );
};
```

### 6. Firebase Cloud Messaging (Push Notifications)

**Status:** 📋 Ready for implementation

1. **Installation**
```bash
expo install expo-notifications
expo install @react-native-firebase/messaging
```

2. **Setup**
```typescript
import * as Notifications from 'expo-notifications';

// Request permission
const { status } = await Notifications.requestPermissionsAsync();

// Handle notification
Notifications.addNotificationResponseReceivedListener(response => {
  console.log('Notification opened:', response);
});

// Send local notification
await Notifications.scheduleNotificationAsync({
  content: {
    title: 'Job Reminder',
    body: 'You have a cleaning job in 1 hour',
    data: { jobId: 'job-123' },
  },
  trigger: {
    seconds: 3600, // 1 hour from now
  },
});
```

---

## Database Schema (for Backend)

When you build the backend, use this schema:

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  first_name VARCHAR NOT NULL,
  last_name VARCHAR NOT NULL,
  phone VARCHAR,
  role ENUM('owner', 'manager', 'technician', 'client'),
  business_id UUID REFERENCES businesses(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Customers Table
```sql
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id),
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE,
  phone VARCHAR,
  address VARCHAR,
  city VARCHAR,
  state VARCHAR,
  zip_code VARCHAR,
  notes TEXT,
  service_frequency ENUM('weekly', 'biweekly', 'monthly', 'one-time'),
  preferred_technician_id UUID REFERENCES technicians(id),
  total_jobs INT DEFAULT 0,
  last_service DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id),
  customer_id UUID REFERENCES customers(id),
  technician_id UUID REFERENCES technicians(id),
  status ENUM('scheduled', 'in-progress', 'completed', 'cancelled'),
  type ENUM('residential', 'commercial', 'deep-clean', 'move-out'),
  scheduled_date DATE,
  scheduled_time VARCHAR,
  duration INT, -- minutes
  address VARCHAR,
  price DECIMAL(10, 2),
  notes TEXT,
  is_recurring BOOLEAN DEFAULT FALSE,
  recurring_pattern_id UUID REFERENCES recurring_patterns(id),
  clock_in_time TIMESTAMP,
  clock_out_time TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Invoices Table
```sql
CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id),
  customer_id UUID REFERENCES customers(id),
  job_id UUID REFERENCES jobs(id),
  invoice_number VARCHAR UNIQUE NOT NULL,
  status ENUM('draft', 'sent', 'viewed', 'partial', 'paid', 'overdue', 'cancelled'),
  subtotal DECIMAL(10, 2),
  tax DECIMAL(10, 2),
  discount DECIMAL(10, 2),
  total DECIMAL(10, 2),
  due_date DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  sent_at TIMESTAMP,
  viewed_at TIMESTAMP,
  paid_at TIMESTAMP
);
```

### Payments Table
```sql
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id),
  invoice_id UUID REFERENCES invoices(id),
  customer_id UUID REFERENCES customers(id),
  amount DECIMAL(10, 2),
  method ENUM('credit_card', 'debit_card', 'ach', 'check', 'cash', 'other'),
  status ENUM('pending', 'processing', 'completed', 'failed', 'refunded'),
  transaction_id VARCHAR,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## API Endpoints to Implement

### Authentication
```
POST   /api/auth/login
POST   /api/auth/register
POST   /api/auth/logout
POST   /api/auth/refresh-token
GET    /api/auth/me
```

### Jobs
```
GET    /api/jobs
GET    /api/jobs/:id
POST   /api/jobs
PUT    /api/jobs/:id
DELETE /api/jobs/:id
GET    /api/jobs/customer/:customerId
GET    /api/jobs/technician/:technicianId
```

### Customers
```
GET    /api/customers
GET    /api/customers/:id
POST   /api/customers
PUT    /api/customers/:id
DELETE /api/customers/:id
```

### Invoices
```
GET    /api/invoices
GET    /api/invoices/:id
POST   /api/invoices
PUT    /api/invoices/:id
DELETE /api/invoices/:id
POST   /api/invoices/:id/send
POST   /api/invoices/:id/mark-viewed
GET    /api/invoices/:id/pdf
```

### Quotes
```
GET    /api/quotes
GET    /api/quotes/:id
POST   /api/quotes
PUT    /api/quotes/:id
DELETE /api/quotes/:id
POST   /api/quotes/:id/send
POST   /api/quotes/:id/accept
POST   /api/quotes/:id/reject
```

### Payments
```
POST   /api/payments
GET    /api/payments/:invoiceId
POST   /api/payments/:id/refund
GET    /api/payments/:id/status
```

---

## Suggested Backend Stack

**Recommended:**
- **Runtime:** Node.js 18+
- **Framework:** Express.js or Fastify
- **Database:** PostgreSQL
- **ORM:** Prisma or TypeORM
- **Auth:** JWT + bcrypt
- **File Storage:** AWS S3
- **Payments:** Stripe
- **SMS:** Twilio
- **Email:** SendGrid
- **Deployment:** Heroku, Railway, or AWS

**Alternative:**
- **Runtime:** Python 3.10+
- **Framework:** Django REST Framework or FastAPI
- **Database:** PostgreSQL
- **ORM:** Django ORM or SQLAlchemy
- **Auth:** JWT + bcrypt
- **File Storage:** AWS S3
- **Payments:** Stripe
- **SMS:** Twilio
- **Email:** SendGrid
- **Deployment:** Heroku, Railway, or AWS

---

## Testing Credentials (For Development)

### Mock Test User
```
Email: brenda@cleanifypro.com
Password: demo (any password works in frontend mock)
Role: owner
```

### Stripe Test Cards
```
Success:      4242 4242 4242 4242
Decline:      4000 0000 0000 0002
No CVC Match: 4000 0000 0000 0127
```

All with any future expiry date and any 3-digit CVC.

---

## Deployment Checklist

Before deploying to production:

- [ ] Backend API deployed and tested
- [ ] Database migrations run
- [ ] Environment variables configured
- [ ] Stripe keys set up (production keys)
- [ ] Twilio credentials configured
- [ ] SendGrid API key added
- [ ] AWS S3 bucket created
- [ ] CORS configured
- [ ] SSL/TLS certificates
- [ ] Rate limiting enabled
- [ ] Error logging set up (Sentry)
- [ ] Analytics configured
- [ ] App signing certificates generated
- [ ] TestFlight build ready (iOS)
- [ ] Internal testing complete

---

## Monitoring & Analytics

### Error Tracking
```typescript
import * as Sentry from "sentry-expo";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  enableInExpoDevelopment: true,
  debug: __DEV__,
});
```

### Analytics
```typescript
import { Analytics } from '@segment/analytics-react-native';

Analytics.setup('YOUR_WRITE_KEY', {
  using: ['Segment'],
});

// Track events
Analytics.track('Invoice Created', {
  invoiceId: '123',
  amount: 150,
});
```

---

This configuration guide provides everything needed to integrate with backend services!
