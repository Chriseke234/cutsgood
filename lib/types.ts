export interface Service {
  id: string;
  slug: string;
  name: string;
  category: 'Hair' | 'Beard' | 'Shave' | 'Treatments' | 'Packages';
  shortDescription: string;
  fullDescription: string;
  price: number;
  durationMinutes: number;
  iconName: 'scissors' | 'sparkles' | 'flame' | 'palette' | 'heart-handshake' | 'crown' | 'shield-check' | 'zap';
  image: string;
  popular?: boolean;
  perks: string[];
  includes: string[];
}

export interface Barber {
  id: string;
  slug: string;
  name: string;
  title: string;
  specialty: string;
  experienceYears: number;
  bio: string;
  image: string;
  rating: number;
  reviewCount: number;
  workingDays: string[];
  workingHours: string;
  specialtiesList: string[];
  quote: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'Hair Care' | 'Beard Care' | 'Shaving' | 'Grooming Tools' | 'Gift Sets';
  price: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  volume: string;
  ingredients: string[];
  image: string;
  inStock: boolean;
  featured?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: 'Hair' | 'Beard' | 'Grooming' | 'Style' | 'Barber Tips';
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  service: string;
  rating: number;
  initials: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'Booking & Appointments' | 'Services & Pricing' | 'Style & Grooming' | 'Products & Aftercare' | 'General';
}

export interface AppointmentBooking {
  id?: string;
  serviceId: string;
  serviceName: string;
  barberId: string;
  barberName: string;
  date: string;
  time: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  notes?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
  createdAt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StyleQuizAnswers {
  preferredLook: string;
  stylingTime: string;
  visitFrequency: string;
  maintenancePreference: string;
  occasion: string;
  hairType: string;
  facialHair: string;
}

export interface StyleRecommendation {
  title: string;
  headline: string;
  description: string;
  characteristics: string[];
  recommendedServiceId: string;
  recommendedServiceName: string;
  recommendedBarberId: string;
  recommendedBarberName: string;
  recommendedProductId: string;
  recommendedProductName: string;
  stylingTips: string[];
  suitableForFaceShapes: string[];
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  suggestions?: string[];
  actionLink?: string;
  actionText?: string;
  actionType?: 'book' | 'whatsapp' | 'service' | 'style-quiz' | 'external';
}
