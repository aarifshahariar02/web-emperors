
export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Project {
  id: string;
  client: string;
  tags: string[];
  image: string;
  stat?: string;
  thumbnails?: string[];
}

export interface Testimonial {
  id: string;
  stat: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: string;
  priceYearly: string;
  features: string[];
  isFeatured?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
