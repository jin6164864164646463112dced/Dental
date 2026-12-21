import heroClinicImg from '../assets/images/hero_dental_clinic_1797685988342.jpg';
import doctorPortraitImg from '../assets/images/doctor_portrait_1797685990646.jpg';
import sterilizationSuiteImg from '../assets/images/clinic_sterilization_care_1797685991059.jpg';

/**
 * Single Clinic Configuration File
 * Edit the values below to customize this website for any dental clinic in minutes.
 */

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  duration: string;
  highlight: string;
  icon: 'activity' | 'anchor' | 'sun' | 'smile' | 'heart' | 'shield';
}

export interface HygieneHighlight {
  title: string;
  description: string;
}

export interface PatientReview {
  id: string;
  name: string;
  treatment: string;
  date: string;
  rating: number;
  comment: string;
  initials: string;
}

export interface ClinicHours {
  days: string;
  time: string;
}

export const CLINIC_CONFIG = {
  // Brand & Identity
  name: 'SmileCare Dental Clinic',
  shortName: 'SmileCare Dental',
  neighborhood: 'Nungambakkam',
  city: 'Chennai',
  tagline: 'Gentle, Modern Dental Care in Nungambakkam',
  heroSubtitle:
    'Thoughtful, pain-minimized dental treatments for adults and children—delivered with hospital-grade sterilization, clear explanations, and unhurried appointments.',
  trustSummary: '4.9★ Rated by 100+ Happy Patients',
  reviewCountLabel: '120+ Google Reviews',
  ratingValue: '4.9',

  // Contact & Booking Links (update phone/WhatsApp here to update every button)
  phoneDisplay: '+91 99999 99999',
  phoneHref: 'tel:+919999999999',
  whatsappHref:
    'https://wa.me/919999999999?text=Hello%20Doctor%2C%20I%20would%20like%20to%20book%20a%20dental%20appointment%20at%20your%20clinic.',

  // Address & Map
  addressLine1: 'No. 24, Khader Nawaz Khan Road',
  addressLine2: 'Nungambakkam, Chennai, Tamil Nadu 600006',
  landmark: 'Opposite Taj Coromandel Lane · Ground floor, easy parking',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Nungambakkam,+Chennai,+Tamil+Nadu+600006&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Khader+Nawaz+Khan+Road,+Nungambakkam,+Chennai+600006',

  // Clinic Timings
  hoursShort: 'Mon–Sat · 9:30 AM – 8:30 PM',
  hoursList: [
    { days: 'Monday – Saturday', time: '9:30 AM – 8:30 PM' },
    { days: 'Sunday', time: 'By Appointment Only' },
  ] as ClinicHours[],

  // Media Assets (Vite-bundled ES module imports from /src/assets/images/)
  images: {
    hero: heroClinicImg,
    heroAlt:
      'Sunlit, modern treatment room at SmileCare Dental Clinic in Nungambakkam featuring crisp white cabinetry and soft mint accents',
    doctor: doctorPortraitImg,
    doctorAlt:
      'Portrait of Dr. Priya Sharma, BDS, MDS, smiling warmly inside SmileCare Dental Clinic',
    sterilization: sterilizationSuiteImg,
    sterilizationAlt:
      'Class-B autoclave unit and sealed sterile dental instrument pouches on a white quartz counter',
  },

  // Navigation Links
  navLinks: [
    { label: 'Services', href: '#services' },
    { label: 'About Doctor', href: '#about-doctor' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ],

  // Quick Facts Strip under Hero
  quickHighlights: [
    { label: 'Clinic Hours', value: 'Mon–Sat, 9:30 AM – 8:30 PM' },
    { label: 'Location', value: 'KNK Road, Nungambakkam' },
    { label: 'Sterilization', value: 'Class-B Autoclave Protocol' },
    { label: 'Same-Day Care', value: 'Urgent Toothache Slots' },
  ],

  // Services (6 Core Cards)
  services: [
    {
      id: 'root-canal',
      number: '01',
      title: 'Root Canal Treatment',
      description:
        'Precision, comfort-first endodontic care using rotary instruments and digital imaging to save natural teeth in minimal visits.',
      duration: '45–60 mins',
      highlight: 'Single-visit options',
      icon: 'activity',
    },
    {
      id: 'dental-implants',
      number: '02',
      title: 'Dental Implants',
      description:
        'Biocompatible titanium implants topped with natural-looking ceramic crowns that restore bite strength and smile confidence.',
      duration: 'Phased care',
      highlight: 'Guided placement',
      icon: 'anchor',
    },
    {
      id: 'teeth-whitening',
      number: '03',
      title: 'Teeth Whitening',
      description:
        'Enamel-safe in-clinic whitening designed to gently lift coffee, tea, and age-related stains while keeping sensitivity low.',
      duration: '60 mins',
      highlight: 'Visible in one visit',
      icon: 'sun',
    },
    {
      id: 'braces-aligners',
      number: '04',
      title: 'Braces & Aligners',
      description:
        'Clear removable aligners and modern self-ligating braces tailored for teens and working adults seeking balanced alignment.',
      duration: 'Monthly checks',
      highlight: 'Clear aligner plans',
      icon: 'smile',
    },
    {
      id: 'pediatric-dentistry',
      number: '05',
      title: 'Pediatric Dentistry',
      description:
        'Calm, reassuring checkups, fluoride protection, and gentle cavity care so children build healthy habits without fear.',
      duration: '30 mins',
      highlight: 'Ages 2 to 15',
      icon: 'heart',
    },
    {
      id: 'routine-checkup',
      number: '06',
      title: 'Routine Checkup & Cleaning',
      description:
        'Thorough ultrasonic scaling, polishing, gum health checks, and low-dose digital X-rays to prevent issues before they start.',
      duration: '30–40 mins',
      highlight: 'Recommended every 6 mo',
      icon: 'shield',
    },
  ] as ServiceItem[],

  // About the Doctor
  doctor: {
    name: 'Dr. Priya Sharma',
    credentials: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    registration: 'TN Dental Council Reg. #14829',
    experience: '14+ Years Experience',
    bio: 'Dr. Priya Sharma leads SmileCare Dental Clinic with a simple promise: explain every step honestly, keep procedures gentle, and focus on long-term tooth preservation rather than rushed interventions. Over the past 14 years in Chennai, she has cared for thousands of families, seniors, and anxious first-time patients.',
    approachPoints: [
      'Conservative, tooth-saving treatment philosophy',
      'Clear written estimates before any procedure begins',
      'Dedicated evening and Saturday slots for families',
    ],
  },

  // Hygiene & Sterilization Highlights
  hygieneHighlights: [
    {
      title: 'Class-B Autoclave Sterilization',
      description:
        'Every reusable handpiece and surgical instrument runs through a multi-stage ultrasonic bath and vacuum autoclave cycle.',
    },
    {
      title: 'Sealed Single-Use Pouches',
      description:
        'Instrument trays stay individually sealed in sterilization pouches and are opened right in front of you at chairside.',
    },
    {
      title: 'Low-Radiation Digital X-Rays',
      description:
        'Instant chairside RVG sensors reduce radiation exposure significantly while giving sharp diagnostic clarity.',
    },
    {
      title: 'Sanitized Water & Air Filtration',
      description:
        'Closed RO-treated waterline systems and clinical air purifiers keep every operatory fresh and clean between visits.',
    },
  ] as HygieneHighlight[],

  // Patient Reviews (3 realistic 5-star Google reviews)
  reviews: [
    {
      id: 'rev-1',
      name: 'Karthik Sundaram',
      treatment: 'Root Canal & Crown',
      date: '2 weeks ago',
      rating: 5,
      comment:
        'I walked in nervous after putting off a toothache for months. Dr. Priya explained the X-ray patiently and completed the root canal with almost no discomfort. The clinic is spotless and runs right on time.',
      initials: 'KS',
    },
    {
      id: 'rev-2',
      name: 'Meenakshi Venkatraman',
      treatment: 'Pediatric Checkup',
      date: '1 month ago',
      rating: 5,
      comment:
        'Best dental experience for my seven-year-old daughter. Everyone spoke gently, showed her the instruments before starting, and she left smiling. Booking our Saturday morning slot on WhatsApp took one minute.',
      initials: 'MV',
    },
    {
      id: 'rev-3',
      name: 'Arjun Rajagopal',
      treatment: 'Teeth Cleaning & Whitening',
      date: '2 months ago',
      rating: 5,
      comment:
        'Very transparent clinic in Nungambakkam. No unnecessary procedures pushed—just honest advice, neat sterilization pouches opened in front of me, and great results from my scaling and whitening session.',
      initials: 'AR',
    },
  ] as PatientReview[],

  // Footer
  footerNote: '© 2026 SmileCare Dental Clinic, Nungambakkam, Chennai. All rights reserved.',
};
