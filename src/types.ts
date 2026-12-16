export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  message: string;
  highlight: string;
  imgUrl?: string;
}

export interface BonusItem {
  id: string;
  title: string;
  description: string;
  individualValue: number;
  tag: string;
  iconName: string;
}

export interface MugTemplate {
  id: string;
  name: string;
  category: string;
  hasMockup: boolean;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface CheckoutForm {
  name: string;
  email: string;
  phone: string;
  paymentMethod: 'pix' | 'card';
  cardNumber: string;
  cardExpiry: string;
  cardCVC: string;
  cardName: string;
}
