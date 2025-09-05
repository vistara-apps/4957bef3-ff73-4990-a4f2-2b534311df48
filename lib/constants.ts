export const SPECIALTIES = [
  'Primary Care',
  'Cardiology',
  'Dermatology',
  'Endocrinology',
  'Gastroenterology',
  'Neurology',
  'Oncology',
  'Orthopedics',
  'Pediatrics',
  'Psychiatry',
  'Radiology',
  'Urology',
] as const;

export const INSURANCE_PROVIDERS = [
  'Aetna',
  'Anthem',
  'Blue Cross Blue Shield',
  'Cigna',
  'Humana',
  'Kaiser Permanente',
  'Medicaid',
  'Medicare',
  'UnitedHealthcare',
] as const;

export const APPOINTMENT_STATUSES = [
  'scheduled',
  'confirmed',
  'cancelled',
  'completed',
] as const;

export const SEARCH_RADIUS_OPTIONS = [
  { value: '5', label: '5 miles' },
  { value: '10', label: '10 miles' },
  { value: '25', label: '25 miles' },
  { value: '50', label: '50 miles' },
] as const;

export const AVAILABILITY_OPTIONS = [
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
] as const;

export const COMMON_PROCEDURES = [
  'Annual Physical',
  'Blood Test',
  'Colonoscopy',
  'CT Scan',
  'Dental Cleaning',
  'Eye Exam',
  'Mammogram',
  'MRI',
  'Skin Cancer Screening',
  'Vaccination',
  'X-Ray',
] as const;

export const API_ENDPOINTS = {
  PROVIDERS: '/api/providers',
  APPOINTMENTS: '/api/appointments',
  COST_ESTIMATE: '/api/cost-estimate',
  INSURANCE: '/api/insurance',
  USER_PROFILE: '/api/user',
} as const;

export const COLORS = {
  primary: 'hsl(195, 75%, 40%)',
  accent: 'hsl(37, 90%, 55%)',
  bg: 'hsl(210, 30%, 98%)',
  surface: 'hsl(210, 30%, 100%)',
  textPrimary: 'hsl(210, 20%, 15%)',
  textSecondary: 'hsl(210, 15%, 45%)',
} as const;

export const ANIMATION_DURATIONS = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;
