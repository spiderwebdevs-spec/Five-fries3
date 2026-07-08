/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in PKR
  category: 'loaded' | 'classics' | 'masala' | 'combos' | 'drinks' | 'sauces' | 'sides';
  tags?: string[];
  spicyLevel?: 0 | 1 | 2 | 3; // 0 = mild, 1 = spicy, 2 = extra spicy, 3 = dangerous
  image: string;
  popular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  reply?: string; // Cheeky, warm local owner response
  avatar?: string;
  isLocalGuide?: boolean;
}

export type PageId = 'landing' | 'home' | 'menu' | 'story' | 'locations' | 'reviews' | 'contact';

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
