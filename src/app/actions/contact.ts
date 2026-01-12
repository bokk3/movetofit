"use server";

import { validateContactForm } from "@/lib/validation";
import type { LeadSubmission } from "@/types/lead";

// In-memory storage for MVP (would be replaced with database in production)
// This simulates lead storage for demonstration purposes
const leadsStorage: LeadSubmission[] = [];

export interface ContactFormResult {
  success: boolean;
  message?: string;
  errors?: Record<string, string>;
  leadId?: string;
}

/**
 * Server action to handle contact form submissions
 * Validates form data with Zod schema and stores lead data
 * Requirements: 4.5, 4.6
 */
export async function submitContactForm(
  formData: FormData
): Promise<ContactFormResult> {
  // Extract form data
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    classInterest: formData.get("classInterest"),
    message: formData.get("message"),
  };

  // Validate with Zod schema
  const validation = validateContactForm(rawData);

  if (!validation.success) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors: validation.errors,
    };
  }

  try {
    // Create lead submission record
    const lead: LeadSubmission = {
      id: generateLeadId(),
      name: validation.data!.name,
      email: validation.data!.email,
      phone: validation.data!.phone,
      classInterest: validation.data!.classInterest,
      message: validation.data!.message,
      submittedAt: new Date(),
      source: "contact-form",
    };

    // Store lead data (in-memory for MVP)
    await storeLead(lead);

    return {
      success: true,
      message: "Thank you for reaching out! I'll get back to you within 24-48 hours.",
      leadId: lead.id,
    };
  } catch (error) {
    console.error("Failed to store lead:", error);
    return {
      success: false,
      message: "Something went wrong. Please try again later.",
    };
  }
}

/**
 * Store lead data
 * For MVP, uses in-memory storage
 * In production, would use database or external service
 */
async function storeLead(lead: LeadSubmission): Promise<void> {
  // Simulate async storage operation
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  leadsStorage.push(lead);
  
  // Log for development purposes
  if (process.env.NODE_ENV === "development") {
    console.log("Lead stored:", {
      id: lead.id,
      name: lead.name,
      email: lead.email,
      classInterest: lead.classInterest,
      submittedAt: lead.submittedAt,
    });
  }
}

/**
 * Retrieve a lead by ID (for testing round-trip)
 */
export async function getLeadById(id: string): Promise<LeadSubmission | null> {
  return leadsStorage.find((lead) => lead.id === id) || null;
}

/**
 * Get all stored leads (for admin purposes)
 */
export async function getAllLeads(): Promise<LeadSubmission[]> {
  return [...leadsStorage];
}

/**
 * Generate a unique lead ID
 */
function generateLeadId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 8);
  return `lead_${timestamp}_${randomPart}`;
}
