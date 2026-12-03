export type PillarId = 'prototype' | 'pillar-1' | 'pillar-2' | 'pillar-3' | 'pillar-4' | 'pillar-5' | 'pillar-6';

export interface PropertyItem {
  id: string;
  code: string;
  title: string;
  slug: string;
  price: number;
  priceDisplay: string;
  priceNote?: string;
  type: 'Rumah' | 'Ruko' | 'Apartemen' | 'Tanah';
  status: 'Tersedia' | 'Under Offer' | 'Terjual';
  certificate: 'SHM' | 'HGB' | 'Strata Title';
  location: string;
  area: string;
  landArea: number;
  buildingArea: number;
  bedrooms: number;
  bathrooms: number;
  carport: number;
  electricity: string;
  facing: string;
  isExclusive: boolean;
  isFeatured: boolean;
  images: string[];
  description: string;
  features: string[];
  legalChecks: { label: string; verified: boolean }[];
  accessPoints: { label: string; time: string }[];
  coordinates: string;
}

export interface SitemapNode {
  id: string;
  title: string;
  slug: string;
  depth: number;
  semanticRole: string;
  leadPotential: 'High' | 'Medium' | 'Informational';
  indexingPriority: number;
  changeFreq: 'daily' | 'weekly' | 'monthly';
  description: string;
  parent?: string;
  schemaType?: string;
}

export interface ElementorContainerNode {
  id: string;
  title: string;
  tag: string;
  type: 'flex-row' | 'flex-col' | 'grid';
  justification?: string;
  alignment?: string;
  gap?: string;
  cssClasses?: string;
  notes: string;
  children?: ElementorContainerNode[];
}

export interface AcfField {
  name: string;
  key: string;
  type: 'text' | 'number' | 'select' | 'google_map' | 'file' | 'url' | 'true_false';
  label: string;
  instructions: string;
  required: boolean;
  options?: string[];
  elementorDynamicTag: string;
  exampleValue: string;
}

export interface LeadSubmission {
  id: string;
  timestamp: string;
  propertyId: string;
  propertyTitle: string;
  leadName: string;
  whatsapp: string;
  email: string;
  financingMethod: 'KPR' | 'Cash Keras' | 'Cash Bertahap';
  surveyDate: string;
  status: 'New' | 'Contacted' | 'Survey Scheduled' | 'Survey Done' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  notes: string;
}

export interface PropertyFilterCriteria {
  keyword: string;
  type: string;
  area: string;
  minPrice: number;
  maxPrice: number;
  bedrooms: number | 'all';
  certificate: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: 'Pembeli Properti' | 'Pemilik Properti (Owner)';
  propertyTitle: string;
  propertyCode: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  verifiedTransaction: string;
  avatarUrl: string;
  keyHighlight: string;
}

export interface PropertyArticle {
  id: string;
  slug: string;
  title: string;
  seoHeadline: string;
  category: 'Panduan Legalitas' | 'Tips KPR & Finansial' | 'Strategi Jual Beli';
  excerpt: string;
  content: string[];
  readTime: string;
  date: string;
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  imageUrl: string;
  targetKeywords: string[];
  aeoQuickAnswer: string;
}

export interface RecentSaleItem {
  id: string;
  propertyTitle: string;
  propertyCode: string;
  location: string;
  soldPrice: string;
  daysOnMarket: number;
  date: string;
  transactionType: 'AJB Notaris PPAT' | 'KPR Approved' | 'Exclusive Listing Closed';
}
