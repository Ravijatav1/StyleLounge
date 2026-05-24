export interface Service {
  id: string;
  name: string;
  category: 'hair' | 'skin' | 'makeup' | 'nails' | 'extensions' | 'replacement';
  description: string;
  price?: string; // Luxury editorial displays price range or starting prices e.g. "Starts from ₹500" or "Custom Quote"
  benefits?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  serviceTaken: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  image: string;
}

export interface BeforeAfterPair {
  id: string;
  category: string;
  title: string;
  beforeImage: string;
  afterImage: string;
}

export interface AcademyCourse {
  id: string;
  name: string;
  duration: string;
  curriculum: string[];
  eligibility: string;
  description: string;
  price?: string;
}

export interface GalleryItem {
  id: string;
  category: 'hair' | 'makeup' | 'skin' | 'nails' | 'extensions' | 'all';
  imageUrl: string;
  title: string;
  subtitle: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  date: string;
  timeSlot: string;
  specialNote?: string;
  createdAt: string;
}
