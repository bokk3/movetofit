# Implementation Plan: Dance Teacher Website

## Overview

Build a modern, accessible website for a dance and movement instructor using Next.js 14+, TypeScript, Tailwind CSS 4, and shadcn/ui. The implementation follows an incremental approach, starting with project setup and core layout, then building each section component, and finally wiring everything together with form handling and analytics.

## Tasks

- [x] 1. Project Setup and Configuration
  - [x] 1.1 Initialize Next.js project with TypeScript and Tailwind CSS 4
    - Create Next.js app with App Router
    - Configure TypeScript strict mode
    - Set up Tailwind CSS 4 with custom color palette (warm, inviting tones)
    - _Requirements: 6.1_

  - [x] 1.2 Install and configure shadcn/ui
    - Initialize shadcn/ui with default configuration
    - Install required components: Button, Card, Dialog, Input, Textarea, Select, Sheet, NavigationMenu
    - _Requirements: 6.1_

  - [x] 1.3 Create TypeScript type definitions
    - Create `types/content.ts` with all content interfaces
    - Create `types/lead.ts` with lead submission interface
    - _Requirements: 2.2, 4.5_

  - [x] 1.4 Set up form validation schema
    - Create `lib/validation.ts` with Zod contact form schema
    - _Requirements: 4.3_

- [x] 2. Core Layout Components
  - [x] 2.1 Implement Header with responsive navigation
    - Create desktop horizontal navigation
    - Create mobile hamburger menu using Sheet component
    - Implement smooth scroll to anchor sections
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ]* 2.2 Write property test for navigation link functionality
    - **Property 7: Navigation Link Functionality**
    - **Validates: Requirements 5.3**

  - [x] 2.3 Implement Footer component
    - Display Instagram link prominently, Facebook secondary
    - Include contact information
    - _Requirements: 4.4_

- [x] 3. Hero Section
  - [x] 3.1 Implement full-viewport Hero component
    - Full viewport height with background image
    - Text positioned at left-bottom
    - Overlay for text readability
    - CTA button linking to classes or contact
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 4. Classes Section
  - [x] 4.1 Implement ClassCard component
    - Display class name, description, target audience, benefits
    - Visual indicator for senior-friendly classes
    - Expandable details on click
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ]* 4.2 Write property test for class card rendering
    - **Property 1: Class Card Rendering Completeness**
    - **Validates: Requirements 2.1, 2.2**

  - [ ]* 4.3 Write property test for senior-friendly distinction
    - **Property 2: Senior-Friendly Class Distinction**
    - **Validates: Requirements 2.3**

- [x] 5. About Section
  - [x] 5.1 Implement About section component
    - Instructor photo and introduction
    - Qualifications list
    - Teaching philosophy statement
    - _Requirements: 3.1, 3.2, 3.3_

- [x] 6. Gallery Section
  - [x] 6.1 Implement Gallery grid component
    - Responsive grid layout for images
    - Click to open lightbox
    - _Requirements: 9.1, 9.2_

  - [x] 6.2 Implement Lightbox component using Dialog
    - Enlarged image view
    - Previous/Next navigation
    - Close button
    - _Requirements: 9.2, 9.3_

  - [ ]* 6.3 Write property test for gallery lightbox functionality
    - **Property 14: Gallery Lightbox Functionality**
    - **Validates: Requirements 9.2**

- [x] 7. Testimonials Section
  - [x] 7.1 Implement Testimonials carousel/grid component
    - Display testimonial quote, name, and class type
    - Carousel navigation for multiple testimonials
    - _Requirements: 7.1, 7.3_

  - [ ]* 7.2 Write property test for testimonial rendering
    - **Property 12: Testimonial Rendering Completeness**
    - **Validates: Requirements 7.1**

- [x] 8. Schedule Section
  - [x] 8.1 Implement Schedule display component
    - Group classes by day or type
    - Display class name, time, day, location
    - _Requirements: 8.1, 8.2, 8.3_

  - [ ]* 8.2 Write property test for schedule item rendering
    - **Property 13: Schedule Item Rendering Completeness**
    - **Validates: Requirements 8.1, 8.3**

- [x] 9. Contact Section and Form Handling
  - [x] 9.1 Implement Contact form component
    - Fields: name, email, phone (optional), class interest dropdown, message
    - Inline validation error display
    - Success confirmation message
    - _Requirements: 4.1, 4.2, 4.3_

  - [x] 9.2 Implement form submission server action
    - Validate form data with Zod schema
    - Store lead data (API route or local storage for MVP)
    - Return success/error response
    - _Requirements: 4.5, 4.6_

  - [ ]* 9.3 Write property test for form validation errors
    - **Property 3: Form Validation Error Specificity**
    - **Validates: Requirements 4.3**

  - [ ]* 9.4 Write property test for valid form submission
    - **Property 4: Valid Form Submission Success**
    - **Validates: Requirements 4.2**

  - [ ]* 9.5 Write property test for lead data capture
    - **Property 5: Lead Data Capture Completeness**
    - **Validates: Requirements 4.5**

  - [ ]* 9.6 Write property test for lead data persistence
    - **Property 6: Lead Data Persistence Round-Trip**
    - **Validates: Requirements 4.6**

- [ ] 10. Checkpoint - Core functionality complete
  - Ensure all tests pass, ask the user if questions arise.

- [x] 11. Pricing Messaging
  - [x] 11.1 Add flexible pricing messaging to relevant sections
    - Add pricing message to contact section (already implemented via `pricingMessage` prop)
    - Ensure no fixed price values displayed
    - Encourage contact for pricing details
    - _Requirements: 11.1, 11.2, 11.3_

  - [ ]* 11.2 Write property test for no fixed pricing
    - **Property 15: No Fixed Pricing Values**
    - **Validates: Requirements 11.2**

- [x] 12. Accessibility Implementation
  - [x] 12.1 Implement accessibility features
    - Ensure minimum font sizes (16px body, 14px secondary)
    - Verify WCAG AA contrast ratios
    - Add keyboard navigation support
    - Add alt text to all images
    - _Requirements: 6.2, 6.3, 6.4, 6.5_

  - [ ]* 12.2 Write property test for minimum font sizes
    - **Property 8: Minimum Font Size Compliance**
    - **Validates: Requirements 6.2**

  - [ ]* 12.3 Write property test for image alt text
    - **Property 11: Image Alt Text Presence**
    - **Validates: Requirements 6.5**

- [x] 13. Analytics Integration
  - [x] 13.1 Set up analytics tracking
    - Integrate Google Analytics 4 or Vercel Analytics
    - Add cookie consent banner
    - Track page views and key interactions (CTA clicks, form submissions)
    - _Requirements: 10.1, 10.2, 10.3_

- [x] 14. Main Page Assembly
  - [x] 14.1 Wire all sections together in app/page.tsx
    - Import and arrange all section components
    - Add section IDs for anchor navigation
    - Create sample content data for initial deployment
    - _Requirements: All_

- [ ] 15. Final Checkpoint
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
