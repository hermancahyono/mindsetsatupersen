export type VideoCategory =
  | 'Atur Gaji'
  | 'Tips Menabung'
  | 'Bebas Hutang'
  | 'Investasi Pemula'
  | 'Mindset Finansial';

export interface Video {
  id: string;
  title: string;
  category: VideoCategory;
  duration: string;
  views: string;
  uploadDate: string;
  thumbnailUrl: string;
  youtubeUrl: string;
  description: string;
  isPopular?: boolean;
}

export interface Product {
  id: string;
  badge: string;
  name: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaUrl: string;
  highlight?: boolean;
  icon: 'gift' | 'book' | 'map';
}

export interface RecommendedTools {
  title: string;
  description: string;
  items: string[];
  ctaText: string;
  ctaUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  story: string;
  metric: string;
}

export interface ChannelStats {
  totalViews: string;
  subscribers: string;
  totalVideos: string;
  activeMembers: string;
  satisfactionRate: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LeadMagnetItem {
  title: string;
  description: string;
}

export interface LeadMagnetStep {
  title: string;
  description: string;
}
