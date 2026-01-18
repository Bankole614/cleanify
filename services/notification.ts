// Notification Service
// Handles SMS, Email, and In-app notifications
import { Job, Customer } from '@/types';

export interface NotificationPayload {
  type: 'sms' | 'email' | 'push';
  recipient: string;
  subject?: string;
  message: string;
  data?: Record<string, any>;
}

class NotificationService {
  private notifications: NotificationPayload[] = [];

  /**
   * Send SMS reminder to customer
   */
  async sendCustomerReminder(job: Job, hoursBeforeJob: number): Promise<boolean> {
    try {
      const message = `Hi ${job.customer.name}, we have your cleaning service scheduled for ${job.scheduledTime} today. Our team will be there soon!`;

      const notification: NotificationPayload = {
        type: 'sms',
        recipient: job.customer.phone,
        message,
        data: {
          jobId: job.id,
          customerId: job.customer.id,
          hoursBeforeJob,
        },
      };

      this.notifications.push(notification);
      // TODO: Integrate with Twilio API
      return true;
    } catch (error) {
      console.error('Failed to send customer reminder:', error);
      return false;
    }
  }

  /**
   * Send job completion notification to customer
   */
  async sendJobCompletionNotification(job: Job): Promise<boolean> {
    try {
      const message = `Hi ${job.customer.name}, your cleaning service has been completed. Thank you for choosing us!`;

      const notification: NotificationPayload = {
        type: 'sms',
        recipient: job.customer.phone,
        message,
        data: {
          jobId: job.id,
          customerId: job.customer.id,
        },
      };

      this.notifications.push(notification);
      // TODO: Integrate with Twilio API
      return true;
    } catch (error) {
      console.error('Failed to send job completion notification:', error);
      return false;
    }
  }

  /**
   * Send review request to customer
   */
  async sendReviewRequest(job: Job, reviewUrl: string): Promise<boolean> {
    try {
      const emailMessage = `
        Hi ${job.customer.name},

        Thank you for choosing us for your cleaning needs! We hope you're satisfied with our service.

        We'd greatly appreciate it if you could leave a review. Your feedback helps us improve!

        Leave a review: ${reviewUrl}

        Best regards,
        Cleanify Pro
      `;

      const notification: NotificationPayload = {
        type: 'email',
        recipient: job.customer.email,
        subject: 'Leave us a review!',
        message: emailMessage,
        data: {
          jobId: job.id,
          customerId: job.customer.id,
        },
      };

      this.notifications.push(notification);
      // TODO: Integrate with email service (SendGrid, etc.)
      return true;
    } catch (error) {
      console.error('Failed to send review request:', error);
      return false;
    }
  }

  /**
   * Send invoice reminder
   */
  async sendInvoiceReminder(customer: Customer, invoiceNumber: string, dueDate: Date): Promise<boolean> {
    try {
      const dueDateStr = dueDate.toLocaleDateString();
      const message = `Hi ${customer.name}, your invoice ${invoiceNumber} is due on ${dueDateStr}. Please remit payment at your earliest convenience.`;

      const notification: NotificationPayload = {
        type: 'email',
        recipient: customer.email,
        subject: `Invoice ${invoiceNumber} Due Reminder`,
        message,
        data: {
          customerId: customer.id,
          invoiceNumber,
        },
      };

      this.notifications.push(notification);
      // TODO: Integrate with email service
      return true;
    } catch (error) {
      console.error('Failed to send invoice reminder:', error);
      return false;
    }
  }

  /**
   * Send quote to customer
   */
  async sendQuote(
    customer: Customer,
    quoteNumber: string,
    total: number,
    viewUrl: string
  ): Promise<boolean> {
    try {
      const emailMessage = `
        Hi ${customer.name},

        We've prepared a quote for your cleaning service:

        Quote #: ${quoteNumber}
        Total: $${total.toFixed(2)}

        View and accept the quote here: ${viewUrl}

        This quote is valid for 30 days.

        Best regards,
        Cleanify Pro
      `;

      const notification: NotificationPayload = {
        type: 'email',
        recipient: customer.email,
        subject: `Quote ${quoteNumber} from Cleanify Pro`,
        message: emailMessage,
        data: {
          customerId: customer.id,
          quoteNumber,
        },
      };

      this.notifications.push(notification);
      // TODO: Integrate with email service
      return true;
    } catch (error) {
      console.error('Failed to send quote:', error);
      return false;
    }
  }

  /**
   * Send payment confirmation
   */
  async sendPaymentConfirmation(
    customer: Customer,
    invoiceNumber: string,
    amount: number
  ): Promise<boolean> {
    try {
      const emailMessage = `
        Hi ${customer.name},

        We've received your payment of $${amount.toFixed(2)} for invoice ${invoiceNumber}.

        Thank you for your prompt payment!

        Best regards,
        Cleanify Pro
      `;

      const notification: NotificationPayload = {
        type: 'email',
        recipient: customer.email,
        subject: `Payment Confirmation - Invoice ${invoiceNumber}`,
        message: emailMessage,
        data: {
          customerId: customer.id,
          invoiceNumber,
          amount,
        },
      };

      this.notifications.push(notification);
      // TODO: Integrate with email service
      return true;
    } catch (error) {
      console.error('Failed to send payment confirmation:', error);
      return false;
    }
  }

  /**
   * Get all queued notifications
   */
  getNotifications(): NotificationPayload[] {
    return [...this.notifications];
  }

  /**
   * Clear notifications
   */
  clearNotifications(): void {
    this.notifications = [];
  }
}

export const notificationService = new NotificationService();
