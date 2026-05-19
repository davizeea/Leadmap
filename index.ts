export type LeadScore = 'hot' | 'medium' | 'cold';
export type LeadStatus = 'new' | 'sent' | 'replied' | 'interested' | 'client' | 'no_interest';

export interface Lead {
  id: string;
  name: string;
  phone?: string;
  whatsapp?: string;
  address: string;
  city: string;
  category: string;
  rating: number;
  reviewCount: number;
  hasWebsite: boolean;
  website?: string;
  hasInstagram: boolean;
  instagram?: string;
  instagramFollowers?: number;
  lastInstagramPost?: string;
  photos: number;
  score: LeadScore;
  scoreLabel: string;
  opportunity: string;
  status: LeadStatus;
  isFavorite: boolean;
  contactedAt?: string;
  notes?: string;
  messagesSent?: number;
  createdAt: string;
  placeId?: string;
  lat?: number;
  lng?: number;
}

export interface SearchParams {
  niche: string;
  city: string;
  radius: number;
  filters: {
    noWebsite: boolean;
    noInstagram: boolean;
    minRating: number;
    minReviews: number;
    category: string;
  };
}

export interface MessageTemplate {
  id: string;
  name: string;
  content: string;
  createdAt: string;
  usageCount: number;
}

export interface DashboardStats {
  messagesSentToday: number;
  messagesTotalMonth: number;
  repliesReceived: number;
  responseRate: number;
  clientsClosed: number;
  savedLeads: number;
  hotLeads: number;
  opportunities: number;
}

export interface Goal {
  id: string;
  label: string;
  current: number;
  target: number;
  type: 'messages' | 'replies' | 'clients';
}

export interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'premium';
  trialDaysLeft: number;
  trialStarted: string;
  avatar?: string;
}
