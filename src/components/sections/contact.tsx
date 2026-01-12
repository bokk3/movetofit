"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Instagram, Facebook, Mail, Phone, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import type { ContactPageContent, ClassOffering } from "@/types/content";
import type { ContactFormState } from "@/types/lead";
import { submitContactForm } from "@/app/actions/contact";
import { analyticsEvents } from "@/components/analytics";

interface ContactSectionProps extends ContactPageContent {
  classes: ClassOffering[];
  className?: string;
}

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function FormField({ label, htmlFor, error, required, children }: FormFieldProps) {
  const errorId = `${htmlFor}-error`;
  return (
    <div className="space-y-2">
      <label
        htmlFor={htmlFor}
        className="text-base font-medium text-foreground"
      >
        {label}
        {required && <span className="text-destructive ml-1" aria-hidden="true">*</span>}
        {required && <span className="sr-only">(required)</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className="text-base text-destructive flex items-center gap-1" role="alert">
          <AlertCircle className="h-4 w-4" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactSection({
  heading,
  subheading,
  email,
  phone,
  instagramUrl,
  facebookUrl,
  pricingMessage,
  classes,
  className,
}: ContactSectionProps) {
  const [formState, setFormState] = React.useState<ContactFormState>({
    status: "idle",
  });
  const formRef = React.useRef<HTMLFormElement>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    setFormState({ status: "submitting" });
    
    const formData = new FormData(event.currentTarget);
    const result = await submitContactForm(formData);
    
    if (result.success) {
      setFormState({ status: "success", message: result.message });
      formRef.current?.reset();
      analyticsEvents.formSubmission('contact_form', true);
    } else {
      setFormState({
        status: "error",
        errors: result.errors,
        message: result.message,
      });
      analyticsEvents.formSubmission('contact_form', false);
    }
  }

  const isSubmitting = formState.status === "submitting";
  const isSuccess = formState.status === "success";

  return (
    <section
      id="contact"
      className={cn("py-16 md:py-24 bg-muted/30", className)}
      aria-labelledby="contact-heading"
      tabIndex={-1}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2
                id="contact-heading"
                className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl text-foreground"
              >
                {heading}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {subheading}
              </p>
            </div>

            {/* Pricing Message */}
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="pt-6">
                <p className="text-muted-foreground italic text-base">
                  {pricingMessage}
                </p>
              </CardContent>
            </Card>

            {/* Contact Details */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Get in Touch
              </h3>
              <div className="space-y-3">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md p-1 -m-1"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  <span>{email}</span>
                </a>
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md p-1 -m-1"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">
                Follow Along
              </h3>
              <div className="flex gap-4">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-base"
                  aria-label="Follow on Instagram (opens in new tab)"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                {facebookUrl && (
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input hover:bg-accent transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-base"
                    aria-label="Follow on Facebook (opens in new tab)"
                  >
                    <Facebook className="h-5 w-5" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="shadow-lg">
            <CardContent className="pt-6">
              {isSuccess ? (
                <div className="text-center py-8 space-y-4" role="status" aria-live="polite">
                  <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-green-600" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-base">
                    {formState.message || "Thank you for reaching out. I'll get back to you soon!"}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setFormState({ status: "idle" })}
                    className="min-h-[44px] text-base"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                  aria-label="Contact form"
                >
                  <FormField
                    label="Name"
                    htmlFor="name"
                    error={formState.errors?.name}
                    required
                  >
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      aria-invalid={!!formState.errors?.name}
                      aria-describedby={formState.errors?.name ? "name-error" : undefined}
                      disabled={isSubmitting}
                      required
                      className="text-base min-h-[44px]"
                    />
                  </FormField>

                  <FormField
                    label="Email"
                    htmlFor="email"
                    error={formState.errors?.email}
                    required
                  >
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      aria-invalid={!!formState.errors?.email}
                      aria-describedby={formState.errors?.email ? "email-error" : undefined}
                      disabled={isSubmitting}
                      required
                      className="text-base min-h-[44px]"
                    />
                  </FormField>

                  <FormField
                    label="Phone (optional)"
                    htmlFor="phone"
                    error={formState.errors?.phone}
                  >
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(555) 123-4567"
                      aria-invalid={!!formState.errors?.phone}
                      aria-describedby={formState.errors?.phone ? "phone-error" : undefined}
                      disabled={isSubmitting}
                      className="text-base min-h-[44px]"
                    />
                  </FormField>

                  <FormField
                    label="Class Interest"
                    htmlFor="classInterest"
                    error={formState.errors?.classInterest}
                    required
                  >
                    <Select name="classInterest" disabled={isSubmitting}>
                      <SelectTrigger
                        id="classInterest"
                        className="w-full text-base min-h-[44px]"
                        aria-invalid={!!formState.errors?.classInterest}
                        aria-describedby={formState.errors?.classInterest ? "classInterest-error" : undefined}
                      >
                        <SelectValue placeholder="Select a class type" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((classItem) => (
                          <SelectItem key={classItem.id} value={classItem.name} className="text-base">
                            {classItem.name}
                            {classItem.isSeniorFriendly && " (Senior-Friendly)"}
                          </SelectItem>
                        ))}
                        <SelectItem value="general" className="text-base">General Inquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormField>

                  <FormField
                    label="Message"
                    htmlFor="message"
                    error={formState.errors?.message}
                    required
                  >
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me about your fitness goals or ask any questions..."
                      rows={4}
                      aria-invalid={!!formState.errors?.message}
                      aria-describedby={formState.errors?.message ? "message-error" : undefined}
                      disabled={isSubmitting}
                      required
                      className="text-base min-h-[120px]"
                    />
                  </FormField>

                  {formState.status === "error" && formState.message && (
                    <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-base" role="alert">
                      {formState.message}
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full min-h-[44px] text-base"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
