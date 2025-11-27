
export enum EventType {
  WEDDING = 'Wedding',
  CORPORATE = 'Corporate',
  PARTY = 'Private Party',
  FESTIVAL = 'Festival',
  OTHER = 'Other'
}

export enum BookingStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled'
}

export interface ClientInfo {
  name: string;
  email: string;
  phone: string;
}

export interface EventDetails {
  date: string;
  eventType: EventType;
  guestCount: number;
  venue: string;
  vibeDescription: string;
  budget: number;
}

export interface AIPackageRecommendation {
  packageName: string;
  priceEstimate: number;
  description: string;
  includedServices: string[];
  staffRequired: string[];
  reasoning: string;
}

export interface Booking {
  id: string;
  client: ClientInfo;
  event: EventDetails;
  status: BookingStatus;
  selectedPackage: AIPackageRecommendation | null;
  createdAt: string;
}

export interface CrmStats {
  revenue: number;
  pendingBookings: number;
  upcomingEvents: number;
}

// --- Merch Types ---
export interface ProductVariant {
  sku: string;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  price_cents: number;
  currency: string;
  img: string;
  desc: string;
  variants: ProductVariant[];
}

export interface CartItem {
  id: string;
  name: string;
  price_cents: number;
  currency: string;
  variant: string;
  variant_label: string;
  qty: number;
}

// --- Blog Types ---
export interface BlogPost {
  id: string;
  title: string;
  category: 'Wedding' | 'Corporate' | 'Festival' | 'Behind the Scenes';
  date: string;
  excerpt: string;
  imageUrl: string;
  tags: string[];
}
