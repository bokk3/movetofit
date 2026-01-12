"use client";

import { Header, Footer } from "@/components/layout";
import {
  Hero,
  ClassesSection,
  About,
  GallerySection,
  TestimonialsSection,
  ScheduleSection,
  ContactSection,
} from "@/components/sections";
import type {
  NavigationItem,
  SocialLink,
  ContactInfo,
  HeroContent,
  ClassOffering,
  AboutContent,
  GalleryImage,
  Testimonial,
  ScheduleItem,
  ContactPageContent,
} from "@/types/content";

// Sample navigation items for anchor navigation
const navigationItems: NavigationItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Classes", href: "#classes" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Schedule", href: "#schedule" },
  { label: "Contact", href: "#contact" },
];

// Sample hero content
const heroContent: HeroContent = {
  headline: "Move, Dance, and Feel Alive",
  tagline:
    "Join our welcoming community for Zumba, chair yoga, and dance classes designed for all ages and abilities. Your journey to joy through movement starts here.",
  ctaText: "Explore Classes",
  ctaHref: "#classes",
  backgroundImage: "/images/hero-dance.jpg",
};

// Sample class offerings
const classOfferings: ClassOffering[] = [
  {
    id: "zumba",
    name: "Zumba Fitness",
    description:
      "High-energy dance fitness that combines Latin and international music with dance moves. A fun, effective workout that feels more like a party than exercise!",
    targetAudience: "Adults of all fitness levels",
    benefits: [
      "Burns calories while having fun",
      "Improves cardiovascular health",
      "Boosts mood and energy",
      "No dance experience needed",
    ],
    isSeniorFriendly: false,
    image: "/images/zumba-class.jpg",
  },
  {
    id: "chair-yoga",
    name: "Chair Yoga",
    description:
      "Gentle yoga practice adapted for seated positions, perfect for those with limited mobility or balance concerns. Experience the benefits of yoga in a safe, supportive environment.",
    targetAudience: "Seniors and those with mobility limitations",
    benefits: [
      "Improves flexibility and range of motion",
      "Reduces stress and anxiety",
      "Gentle on joints",
      "Builds strength gradually",
    ],
    isSeniorFriendly: true,
    image: "/images/chair-yoga.jpg",
  },
  {
    id: "seated-zumba",
    name: "Seated Zumba Gold",
    description:
      "All the fun of Zumba adapted for seated participants. Dance to great music while staying safe and comfortable in your chair.",
    targetAudience: "Seniors and those preferring seated exercise",
    benefits: [
      "Low-impact cardio workout",
      "Improves coordination",
      "Social and fun atmosphere",
      "Adaptable to all abilities",
    ],
    isSeniorFriendly: true,
    image: "/images/seated-zumba.jpg",
  },
  {
    id: "dance-basics",
    name: "Dance Basics",
    description:
      "Learn fundamental dance techniques in a relaxed, judgment-free environment. Perfect for beginners wanting to build confidence on the dance floor.",
    targetAudience: "Beginners and those returning to dance",
    benefits: [
      "Learn proper technique",
      "Build confidence",
      "Meet new people",
      "Foundation for other dance styles",
    ],
    isSeniorFriendly: false,
    image: "/images/dance-basics.jpg",
  },
  {
    id: "latin-dance",
    name: "Latin Dance",
    description:
      "Explore the rhythms of salsa, bachata, and merengue. Learn authentic moves and styling in a fun, social atmosphere.",
    targetAudience: "All levels welcome",
    benefits: [
      "Learn multiple dance styles",
      "Great cardio workout",
      "Social dancing skills",
      "Cultural appreciation",
    ],
    isSeniorFriendly: false,
    image: "/images/latin-dance.jpg",
  },
  {
    id: "gentle-movement",
    name: "Gentle Movement",
    description:
      "A slow-paced class focusing on stretching, balance, and mindful movement. Ideal for those seeking a calming, restorative practice.",
    targetAudience: "All ages, especially seniors",
    benefits: [
      "Improves balance and stability",
      "Reduces stiffness",
      "Promotes relaxation",
      "Can be done standing or seated",
    ],
    isSeniorFriendly: true,
    image: "/images/gentle-movement.jpg",
  },
];


// Sample about content
const aboutContent: AboutContent = {
  instructorName: "Maria Santos",
  photo: "/images/instructor.jpg",
  introduction:
    "With over 15 years of experience in dance and fitness instruction, I believe that movement is for everyone. My passion is creating a welcoming space where people of all ages and abilities can discover the joy of dance and the benefits of mindful movement. Whether you're looking to get fit, have fun, or simply move more, I'm here to guide you on your journey.",
  qualifications: [
    "Licensed Zumba Instructor (ZIN™ Member)",
    "Certified Chair Yoga Teacher",
    "ACE Certified Group Fitness Instructor",
    "CPR/AED Certified",
    "Specialized training in senior fitness",
    "15+ years teaching experience",
  ],
  philosophy:
    "Every body is a dancer's body. My classes are judgment-free zones where we celebrate movement, not perfection. I adapt every class to meet you where you are, because fitness should be accessible, enjoyable, and empowering for everyone.",
};

// Sample gallery images
const galleryImages: GalleryImage[] = [
  {
    id: "gallery-1",
    src: "/images/gallery/zumba-action.jpg",
    alt: "Energetic Zumba class with participants dancing",
    classType: "regular",
  },
  {
    id: "gallery-2",
    src: "/images/gallery/chair-yoga-group.jpg",
    alt: "Chair yoga session with seniors stretching",
    classType: "senior",
  },
  {
    id: "gallery-3",
    src: "/images/gallery/dance-basics.jpg",
    alt: "Dance basics class learning new steps",
    classType: "regular",
  },
  {
    id: "gallery-4",
    src: "/images/gallery/seated-zumba.jpg",
    alt: "Seated Zumba Gold class having fun",
    classType: "senior",
  },
  {
    id: "gallery-5",
    src: "/images/gallery/latin-dance.jpg",
    alt: "Latin dance class practicing salsa moves",
    classType: "regular",
  },
  {
    id: "gallery-6",
    src: "/images/gallery/gentle-movement.jpg",
    alt: "Gentle movement class doing balance exercises",
    classType: "senior",
  },
  {
    id: "gallery-7",
    src: "/images/gallery/studio-space.jpg",
    alt: "Bright and welcoming dance studio space",
    classType: "general",
  },
  {
    id: "gallery-8",
    src: "/images/gallery/community.jpg",
    alt: "Community members celebrating after class",
    classType: "general",
  },
];

// Sample testimonials
const testimonials: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Dorothy M.",
    classType: "Chair Yoga",
    quote:
      "At 78, I thought my dancing days were over. Maria's chair yoga class has given me back my flexibility and confidence. I look forward to every session!",
    image: "/images/testimonials/dorothy.jpg",
  },
  {
    id: "testimonial-2",
    name: "Jennifer K.",
    classType: "Zumba Fitness",
    quote:
      "I've tried so many fitness classes, but Maria's Zumba is the only one I've stuck with for over two years. It doesn't feel like exercise—it feels like a celebration!",
    image: "/images/testimonials/jennifer.jpg",
  },
  {
    id: "testimonial-3",
    name: "Robert T.",
    classType: "Seated Zumba Gold",
    quote:
      "After my knee surgery, I thought I'd never dance again. The Seated Zumba Gold class lets me enjoy music and movement safely. Maria makes everyone feel included.",
    image: "/images/testimonials/robert.jpg",
  },
  {
    id: "testimonial-4",
    name: "Sarah L.",
    classType: "Latin Dance",
    quote:
      "I came in with two left feet and zero confidence. Now I'm salsa dancing at parties! Maria's patient teaching style made all the difference.",
    image: "/images/testimonials/sarah.jpg",
  },
  {
    id: "testimonial-5",
    name: "Margaret H.",
    classType: "Gentle Movement",
    quote:
      "The gentle movement class has helped my balance tremendously. I feel steadier on my feet and more confident in my daily activities.",
    image: "/images/testimonials/margaret.jpg",
  },
];


// Sample schedule items
const scheduleItems: ScheduleItem[] = [
  {
    id: "schedule-1",
    className: "Zumba Fitness",
    dayOfWeek: "Monday",
    time: "9:00 AM - 10:00 AM",
    location: "Main Studio",
    classType: "regular",
  },
  {
    id: "schedule-2",
    className: "Chair Yoga",
    dayOfWeek: "Monday",
    time: "11:00 AM - 12:00 PM",
    location: "Community Center Room A",
    classType: "senior",
  },
  {
    id: "schedule-3",
    className: "Latin Dance",
    dayOfWeek: "Tuesday",
    time: "7:00 PM - 8:30 PM",
    location: "Main Studio",
    classType: "regular",
  },
  {
    id: "schedule-4",
    className: "Seated Zumba Gold",
    dayOfWeek: "Wednesday",
    time: "10:00 AM - 11:00 AM",
    location: "Senior Center",
    classType: "senior",
  },
  {
    id: "schedule-5",
    className: "Dance Basics",
    dayOfWeek: "Wednesday",
    time: "6:00 PM - 7:00 PM",
    location: "Main Studio",
    classType: "regular",
  },
  {
    id: "schedule-6",
    className: "Gentle Movement",
    dayOfWeek: "Thursday",
    time: "9:30 AM - 10:30 AM",
    location: "Community Center Room A",
    classType: "senior",
  },
  {
    id: "schedule-7",
    className: "Zumba Fitness",
    dayOfWeek: "Thursday",
    time: "6:30 PM - 7:30 PM",
    location: "Main Studio",
    classType: "regular",
  },
  {
    id: "schedule-8",
    className: "Chair Yoga",
    dayOfWeek: "Friday",
    time: "10:00 AM - 11:00 AM",
    location: "Senior Center",
    classType: "senior",
  },
  {
    id: "schedule-9",
    className: "Latin Dance",
    dayOfWeek: "Saturday",
    time: "10:00 AM - 11:30 AM",
    location: "Main Studio",
    classType: "regular",
  },
  {
    id: "schedule-10",
    className: "Zumba Fitness",
    dayOfWeek: "Saturday",
    time: "9:00 AM - 10:00 AM",
    location: "Main Studio",
    classType: "regular",
  },
];

// Sample contact page content
const contactContent: ContactPageContent = {
  heading: "Let's Connect",
  subheading:
    "Have questions about classes or want to start your movement journey? I'd love to hear from you! Fill out the form below or reach out directly.",
  email: "maria@danceandmovement.com",
  phone: "(555) 123-4567",
  instagramUrl: "https://instagram.com/mariadanceandmovement",
  facebookUrl: "https://facebook.com/mariadanceandmovement",
  pricingMessage:
    "Pricing is flexible and personalized to fit your needs. Whether you're interested in drop-in classes, class packages, or private sessions, I'm happy to discuss options that work for you. Contact me to learn more about current rates and any available discounts for seniors or multi-class packages.",
};

// Social links for footer
const socialLinks: SocialLink[] = [
  {
    platform: "instagram",
    url: "https://instagram.com/mariadanceandmovement",
    isPrimary: true,
  },
  {
    platform: "facebook",
    url: "https://facebook.com/mariadanceandmovement",
    isPrimary: false,
  },
];

// Contact info for footer
const contactInfo: ContactInfo = {
  email: "maria@danceandmovement.com",
  phone: "(555) 123-4567",
};

const siteName = "Dance & Movement with Maria";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header navigationItems={navigationItems} siteName={siteName} />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero {...heroContent} />

        {/* Classes Section */}
        <ClassesSection classes={classOfferings} />

        {/* About Section */}
        <About {...aboutContent} />

        {/* Gallery Section */}
        <GallerySection images={galleryImages} />

        {/* Testimonials Section */}
        <TestimonialsSection testimonials={testimonials} />

        {/* Schedule Section */}
        <ScheduleSection scheduleItems={scheduleItems} />

        {/* Contact Section */}
        <ContactSection {...contactContent} classes={classOfferings} />
      </main>

      <Footer
        socialLinks={socialLinks}
        contactInfo={contactInfo}
        siteName={siteName}
      />
    </div>
  );
}
