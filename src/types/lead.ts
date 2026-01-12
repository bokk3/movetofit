// Lead/Contact submission type definitions
// Based on design.md specifications

export interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  classInterest: string;
  message: string;
  submittedAt: Date;
  source?: string; // For analytics tracking
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  classInterest: string;
  message: string;
}

export interface ContactFormState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  errors?: Record<string, string>;
  message?: string;
}
