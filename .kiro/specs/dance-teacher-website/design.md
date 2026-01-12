# Design Document: Dance Teacher Website

## Overview

A modern, single-page application (SPA) style website built with Next.js 14+ (App Router), TypeScript, Tailwind CSS 4, and shadcn/ui components. The website serves as a digital presence for a dance and movement instructor, featuring a warm and inviting design that appeals to visitors of all ages, with particular attention to accessibility for senior visitors.

The architecture follows Next.js best practices with server components where possible, client components for interactivity, and a clean component-based structure.

## Architecture

```mermaid
graph TB
    subgraph "Next.js App Router"
        A[app/page.tsx] --> B[Layout]
        B --> C[Header/Navigation]
        B --> D[Main Content]
        B --> E[Footer]
    end
    
    subgraph "Page Sections"
        D --> F[Hero Section]
        D --> G[Classes Section]
        D --> H[About Section]
        D --> I[Gallery Section]
        D --> J[Testimonials Section]
        D --> K[Schedule Section]
        D --> L[Contact Section]
    end
    
    subgraph "External Services"
        M[Analytics Provider]
        N[Form Submission API]
    end
    
    L --> N
    A --> M
```

### Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: shadcn/ui
- **Analytics**: Google Analytics 4 or Vercel Analytics
- **Form Handling**: Server Actions with local storage/API route for lead capture
- **Icons**: Lucide React (included with shadcn)

## Components and Interfaces

### Core Layout Components

```typescript
// components/layout/header.tsx
interface HeaderProps {
  navigationItems: NavigationItem[];
}

interface NavigationItem {
  label: string;
  href: string;  // Anchor links for SPA-style navigation
}
```

```typescript
// components/layout/footer.tsx
interface FooterProps {
  socialLinks: SocialLink[];
  contactInfo: ContactInfo;
}

interface SocialLink {
  platform: 'instagram' | 'facebook';
  url: string;
  isPrimary: boolean;  // Instagram is primary
}

interface ContactInfo {
  email: string;
  phone?: string;
}
```

### Section Components

```typescript
// components/sections/hero.tsx
interface HeroProps {
  headline: string;
  tagline: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
}
// Full viewport height, text positioned left-bottom
// Background image with overlay for text readability
```

```typescript
// components/sections/classes.tsx
interface ClassesSectionProps {
  classes: ClassOffering[];
}

interface ClassOffering {
  id: string;
  name: string;
  description: string;
  targetAudience: string;
  benefits: string[];
  isSeniorFriendly: boolean;
  image?: string;
}
```

```typescript
// components/sections/about.tsx
interface AboutProps {
  instructorName: string;
  photo: string;
  introduction: string;
  qualifications: string[];
  philosophy: string;
}
```

```typescript
// components/sections/gallery.tsx
interface GalleryProps {
  images: GalleryImage[];
}

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  classType: 'senior' | 'regular' | 'general';
}
```

```typescript
// components/sections/testimonials.tsx
interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

interface Testimonial {
  id: string;
  name: string;
  classType: string;
  quote: string;
  image?: string;
}
```

```typescript
// components/sections/schedule.tsx
interface ScheduleSectionProps {
  scheduleItems: ScheduleItem[];
}

interface ScheduleItem {
  id: string;
  className: string;
  dayOfWeek: string;
  time: string;
  location: string;
  classType: 'senior' | 'regular';
}
```

```typescript
// components/sections/contact.tsx
interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  classInterest: string;
  message: string;
}

interface ContactFormState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  errors?: Record<string, string>;
}
```

### UI Components (shadcn/ui based)

- **Button**: Primary CTA buttons with warm color scheme
- **Card**: Class cards, testimonial cards
- **Dialog**: Lightbox for gallery images
- **Input/Textarea**: Form fields with validation states
- **NavigationMenu**: Desktop navigation
- **Sheet**: Mobile navigation drawer
- **Carousel**: Testimonials display
- **Select**: Class interest dropdown in contact form

## Data Models

### Content Data Structure

```typescript
// types/content.ts
interface SiteContent {
  hero: HeroContent;
  classes: ClassOffering[];
  about: AboutContent;
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  schedule: ScheduleItem[];
  contact: ContactPageContent;
  siteInfo: SiteInfo;
}

interface HeroContent {
  headline: string;
  tagline: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
}

interface AboutContent {
  instructorName: string;
  photo: string;
  introduction: string;
  qualifications: string[];
  philosophy: string;
}

interface ContactPageContent {
  heading: string;
  subheading: string;
  email: string;
  phone?: string;
  instagramUrl: string;
  facebookUrl?: string;
  pricingMessage: string;
}

interface SiteInfo {
  siteName: string;
  tagline: string;
  metaDescription: string;
}
```

### Lead/Contact Submission

```typescript
// types/lead.ts
interface LeadSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  classInterest: string;
  message: string;
  submittedAt: Date;
  source?: string;  // For analytics tracking
}
```

### Form Validation Schema

```typescript
// lib/validation.ts
import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  classInterest: z.string().min(1, 'Please select a class interest'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Class Card Rendering Completeness

*For any* array of class offerings, rendering the classes section SHALL produce exactly one card per class, and each card SHALL contain the class name, description, target audience, and benefits.

**Validates: Requirements 2.1, 2.2**

### Property 2: Senior-Friendly Class Distinction

*For any* class offering where `isSeniorFriendly` is true, the rendered Class_Card SHALL include a visible indicator distinguishing it from regular classes.

**Validates: Requirements 2.3**

### Property 3: Form Validation Error Specificity

*For any* contact form submission with invalid fields, the validation SHALL return error messages that specifically identify each invalid field (e.g., if email is invalid, the error references the email field).

**Validates: Requirements 4.3**

### Property 4: Valid Form Submission Success

*For any* contact form data that passes validation (valid name, email, class interest, and message), submitting the form SHALL result in a success state with confirmation displayed.

**Validates: Requirements 4.2**

### Property 5: Lead Data Capture Completeness

*For any* valid contact form submission, the captured lead data SHALL contain all provided fields: name, email, phone (if provided), class interest, and message.

**Validates: Requirements 4.5**

### Property 6: Lead Data Persistence Round-Trip

*For any* valid lead submission, storing and then retrieving the lead SHALL return data equivalent to the original submission.

**Validates: Requirements 4.6**

### Property 7: Navigation Link Functionality

*For any* navigation item with an anchor href, clicking the link SHALL scroll the viewport to the section matching that anchor.

**Validates: Requirements 5.3**

### Property 8: Minimum Font Size Compliance

*For any* text element in the rendered page, the computed font size SHALL be at least 16px for body text and 14px for secondary text.

**Validates: Requirements 6.2**

### Property 9: WCAG Contrast Compliance

*For any* text element and its background, the color contrast ratio SHALL meet WCAG 2.1 AA standards (4.5:1 for normal text, 3:1 for large text).

**Validates: Requirements 6.3**

### Property 10: Keyboard Accessibility

*For any* interactive element (buttons, links, form inputs), the element SHALL be focusable via keyboard and operable without a mouse.

**Validates: Requirements 6.4**

### Property 11: Image Alt Text Presence

*For any* image element rendered on the page, the element SHALL have a non-empty alt attribute.

**Validates: Requirements 6.5**

### Property 12: Testimonial Rendering Completeness

*For any* testimonial in the testimonials array, the rendered output SHALL include the testimonial name, class type, and quote text.

**Validates: Requirements 7.1**

### Property 13: Schedule Item Rendering Completeness

*For any* schedule item, the rendered output SHALL include the class name, day of week, time, and location.

**Validates: Requirements 8.1, 8.3**

### Property 14: Gallery Lightbox Functionality

*For any* image in the gallery, clicking the image SHALL open a lightbox displaying that image in an enlarged view.

**Validates: Requirements 9.2**

### Property 15: No Fixed Pricing Values

*For any* text content in the pricing-related sections, the content SHALL NOT contain specific currency amounts or fixed price values.

**Validates: Requirements 11.2**

## Error Handling

### Form Validation Errors

- **Empty required fields**: Display inline error message below the field
- **Invalid email format**: Display "Please enter a valid email address"
- **Message too short**: Display "Message must be at least 10 characters"
- **Submission failure**: Display toast notification with retry option

### Image Loading Errors

- **Failed background image**: Fall back to solid color gradient
- **Failed gallery image**: Display placeholder with "Image unavailable" text
- **Failed instructor photo**: Display generic avatar placeholder

### Analytics Errors

- **Script load failure**: Fail silently, do not block page functionality
- **Event tracking failure**: Log to console in development, silent in production

## Testing Strategy

### Unit Tests

Unit tests will verify specific examples and edge cases:

- Hero component renders with correct positioning classes
- Navigation collapses at mobile breakpoint
- Contact form displays validation errors for specific invalid inputs
- Gallery lightbox opens and closes correctly
- Schedule items group correctly by day

### Property-Based Tests

Property-based tests will use **fast-check** library to verify universal properties across generated inputs:

- **Minimum 100 iterations** per property test
- Each test tagged with: **Feature: dance-teacher-website, Property {number}: {property_text}**

Key property tests:
1. Class card rendering produces correct number of cards with all fields
2. Form validation returns field-specific errors for any invalid input combination
3. Lead data round-trip preserves all fields
4. All rendered images have alt text
5. All text meets minimum font size requirements

### Accessibility Testing

- Automated axe-core testing for WCAG compliance
- Keyboard navigation testing for all interactive elements
- Screen reader testing for semantic HTML structure

### Visual Regression Testing

- Snapshot tests for key components at mobile and desktop breakpoints
- Hero section positioning verification
- Navigation responsive behavior
