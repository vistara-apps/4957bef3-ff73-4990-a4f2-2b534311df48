// Core data model types
export interface User {
  userId: string; // on-chain address
  ensName?: string;
  preferences?: UserPreferences;
  walletAddress: string;
}

export interface UserPreferences {
  preferredLocation?: string;
  insurancePlan?: string;
  notifications?: boolean;
}

export interface Provider {
  providerId: string;
  name: string;
  specialty: string;
  address: string;
  contactInfo: ContactInfo;
  networkAffiliations: string[];
  rating?: number;
  distance?: number;
  availableSlots?: TimeSlot[];
}

export interface ContactInfo {
  phone: string;
  email?: string;
  website?: string;
}

export interface InsurancePlan {
  planId: string;
  insurerName: string;
  planName: string;
  coverageDetails: CoverageDetails;
  deductible: number;
  copayInfo: CopayInfo;
}

export interface CoverageDetails {
  inNetworkCoverage: number;
  outOfNetworkCoverage: number;
  preventiveCare: boolean;
  prescriptionCoverage: boolean;
}

export interface CopayInfo {
  primaryCare: number;
  specialist: number;
  urgentCare: number;
  emergency: number;
}

export interface Appointment {
  appointmentId: string;
  userId: string;
  providerId: string;
  dateTime: Date;
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed';
  estimatedCost?: number;
  notes?: string;
}

export interface TimeSlot {
  id: string;
  dateTime: Date;
  available: boolean;
  duration: number; // in minutes
}

export interface CostEstimate {
  procedureName: string;
  estimatedCost: number;
  insuranceCoverage: number;
  outOfPocketCost: number;
  explanation: string;
  factors: string[];
}

export interface SearchFilters {
  location: string;
  specialty: string;
  insuranceNetwork?: string;
  radius?: number;
  availability?: 'today' | 'week' | 'month';
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Component prop types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export interface CardProps {
  variant?: 'default' | 'elevated';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface InputProps {
  type?: 'text' | 'email' | 'tel' | 'password' | 'number';
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  label?: string;
  error?: string;
}

export interface SelectProps {
  options: readonly { readonly value: string; readonly label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  label?: string;
  error?: string;
}
