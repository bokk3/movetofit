// Content type definitions for the dance teacher website
// Based on design.md specifications

export interface NavigationItem {
  label: string;
  href: string; // Anchor links for SPA-style navigation
}

export interface SocialLink {
  platform: 'instagram' | 'facebook';
  url: string;
  isPrimary: boolean; // Instagram is primary
}

export interface ContactInfo {
  email: string;
  phone?: string;
}

export interface HeroContent {
  headline: string;
  tagline: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
}

export interface ClassOffering {
  id: string;
  name: string;
  description: string;
  targetAudience: string;
  benefits: string[];
  isSeniorFriendly: boolean;
  image?: string;
}

export interface AboutContent {
  instructorName: string;
  photo: string;
  introduction: string;
  qualifications: string[];
  philosophy: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  classType: 'senior' | 'regular' | 'general';
}

export interface Testimonial {
  id: string;
  name: string;
  classType: string;
  quote: string;
  image?: string;
}

export interface ScheduleItem {
  id: string;
  className: string;
  dayOfWeek: string;
  time: string;
  location: string;
  classType: 'senior' | 'regular';
}

export interface ContactPageContent {
  heading: string;
  subheading: string;
  email: string;
  phone?: string;
  instagramUrl: string;
  facebookUrl?: string;
  pricingMessage: string;
}

export interface SiteInfo {
  siteName: string;
  tagline: string;
  metaDescription: string;
}

export interface SiteContent {
  hero: HeroContent;
  classes: ClassOffering[];
  about: AboutContent;
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  schedule: ScheduleItem[];
  contact: ContactPageContent;
  siteInfo: SiteInfo;
}
