import { z } from 'zod';

// Contact form validation schema
// Based on design.md specifications and Requirements 4.3
export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  email: z
    .string()
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[\d\s\-+()]+$/.test(val),
      'Please enter a valid phone number'
    ),
  classInterest: z
    .string()
    .min(1, 'Please select a class interest'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
});

// Type inference from schema
export type ContactFormInput = z.infer<typeof contactFormSchema>;

// Validation result type
export interface ValidationResult {
  success: boolean;
  data?: ContactFormInput;
  errors?: Record<string, string>;
}

// Helper function to validate form data
export function validateContactForm(data: unknown): ValidationResult {
  const result = contactFormSchema.safeParse(data);
  
  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }
  
  // Transform Zod errors into a simple field -> message map
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field === 'string' && !errors[field]) {
      errors[field] = issue.message;
    }
  }
  
  return {
    success: false,
    errors,
  };
}
