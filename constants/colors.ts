const tintColorLight = '#0891B2';
const tintColorDark = '#06B6D4';

export default {
  // Brand Colors - Professional Cleaning Theme
  primary: '#2563EB',      // Deep blue - trust & professionalism
  secondary: '#10B981',    // Emerald green - cleanliness & growth
  accent: '#F59E0B',       // Warm amber - energy & quality
  danger: '#EF4444',       // Red - urgency & alerts
  warning: '#F59E0B',      // Amber - warnings
  success: '#10B981',      // Green - success & completion

  // Neutral Colors - Clean & Modern
  light: {
    background: '#FFFFFF',
    surface: '#F8FAFC',
    card: '#FFFFFF',
    border: '#E2E8F0',
    text: '#1E293B',
    textSecondary: '#64748B',
    textTertiary: '#94A3B8',
    shadow: 'rgba(0, 0, 0, 0.1)',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },

  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    card: '#334155',
    border: '#475569',
    text: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textTertiary: '#94A3B8',
    shadow: 'rgba(0, 0, 0, 0.3)',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },

  // Status Colors - Clear Communication
  status: {
    scheduled: '#3B82F6',    // Blue - upcoming
    inProgress: '#F59E0B',   // Amber - active
    completed: '#10B981',    // Green - done
    cancelled: '#6B7280',    // Gray - cancelled
    draft: '#64748B',        // Gray - draft
    sent: '#3B82F6',         // Blue - sent
    paid: '#10B981',         // Green - paid
    overdue: '#EF4444',      // Red - overdue
    accepted: '#10B981',     // Green - accepted
    rejected: '#EF4444',     // Red - rejected
  },

  // Gradients - Modern & Professional
  gradients: {
    primary: ['#2563EB', '#1D4ED8'] as const,
    secondary: ['#10B981', '#059669'] as const,
    accent: ['#F59E0B', '#D97706'] as const,
    success: ['#10B981', '#047857'] as const,
    background: ['#F8FAFC', '#F1F5F9'] as const,
    card: ['#FFFFFF', '#F8FAFC'] as const,
    dark: ['#1E293B', '#0F172A'] as const,
  },

  // Semantic Colors for Specific Use Cases
  job: {
    residential: '#8B5CF6',   // Purple - homes
    commercial: '#2563EB',    // Blue - businesses
    deepClean: '#DC2626',     // Red - intensive
    moveOut: '#F59E0B',       // Amber - transitions
  },

  priority: {
    low: '#6B7280',
    medium: '#F59E0B',
    high: '#EF4444',
    urgent: '#DC2626',
  },

  // Interactive States
  hover: {
    primary: '#1D4ED8',
    secondary: '#059669',
    surface: '#F1F5F9',
  },

  pressed: {
    primary: '#1E40AF',
    secondary: '#047857',
    surface: '#E2E8F0',
  },

  // Transparency Levels
  opacity: {
    light: 0.1,
    medium: 0.2,
    heavy: 0.3,
    overlay: 0.5,
  },

  // Legacy compatibility
  tintColorLight,
  tintColorDark,
  tabIconDefault: '#94A3B8',
  tabIconSelected: tintColorLight,
};
