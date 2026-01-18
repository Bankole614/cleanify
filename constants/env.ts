// Environment configuration
// This file should be updated based on environment (development, staging, production)

export const ENV = {
  // API Configuration
  API_BASE_URL: 'https://api.cleanifypro.com',
  API_VERSION: 'v1',
  
  // Authentication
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
  
  // Limits & Thresholds
  MAX_FILE_UPLOAD_SIZE: 10 * 1024 * 1024, // 10MB
  PAGINATION_LIMIT: 20,
  SYNC_INTERVAL: 5 * 60 * 1000, // 5 minutes
  
  // App Info
  APP_VERSION: '1.0.0',
  BUILD_NUMBER: '1',
};

export const STRIPE_CONFIG = {
  publishableKey: ENV.STRIPE_PUBLIC_KEY,
  merchantDisplayName: 'Cleanify Pro',
};

export const TWILIO_CONFIG = {
  accountSid: ENV.TWILIO_ACCOUNT_SID,
  authToken: '',
};
