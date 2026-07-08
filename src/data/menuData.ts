/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // --- LOADED FRIES: REGULAR (Rs. 399) ---
  {
    id: 'loaded-tikka-reg',
    name: 'Tikka Loaded Fries (Regular)',
    description: 'Golden double-fried crispy potatoes loaded with tender charcoal-smoked chicken tikka chunks, jalapeños, and drizzled with signature sauce.',
    price: 399,
    category: 'loaded',
    tags: ['Best Seller', 'Tikka Chunk', 'Regular'],
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'loaded-seekh-reg',
    name: 'Seekh Kebab Loaded Fries (Regular)',
    description: 'Crispy fries piled high with spiced grilled seekh kebab slices, mint garlic yogurt drizzle, sliced Lahore onions, and melted cheese.',
    price: 399,
    category: 'loaded',
    tags: ['Kebab Specialty', 'Regular'],
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-malai-reg',
    name: 'Malai Boti Loaded Fries (Regular)',
    description: 'Golden fries layered with melt-in-the-mouth creamy chicken malai boti, white garlic herb mayo, and a mild savory cheese blend.',
    price: 399,
    category: 'loaded',
    tags: ['Creamy & Mild', 'Regular'],
    spicyLevel: 0,
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-popcorn-reg',
    name: 'Popcorn Chicken Loaded Fries (Regular)',
    description: 'Golden crispy fries topped with a generous portion of crunchy popcorn chicken bites, loaded with sweet honey mustard and cheese drizzle.',
    price: 399,
    category: 'loaded',
    tags: ['Crunchy Delight', 'Regular'],
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-dragon-reg',
    name: 'Dragon Loaded Fries (Regular)',
    description: 'A fiery Lahori favorite. Extra-crispy fries smothered in hot pepper Dragon fire sauce, sliced fresh red chilies, and liquid cheddar.',
    price: 399,
    category: 'loaded',
    tags: ['Extra Spicy', 'Fire', 'Regular'],
    spicyLevel: 3,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    popular: true
  },

  // --- LOADED FRIES: LARGE (Rs. 499) ---
  {
    id: 'loaded-tikka-lg',
    name: 'Tikka Loaded Fries (Large)',
    description: 'A massive shareable platter of double-fried golden fries loaded with charcoal-smoked chicken tikka chunks, jalapeños, and signature sauce.',
    price: 499,
    category: 'loaded',
    tags: ['Mega Portion', 'Tikka Chunk', 'Large'],
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-seekh-lg',
    name: 'Seekh Kebab Loaded Fries (Large)',
    description: 'A giant bowl of crispy fries piled high with seasoned seekh kebab slices, mint garlic yogurt, onion rings, and double melted cheese.',
    price: 499,
    category: 'loaded',
    tags: ['Mega Portion', 'Large'],
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-malai-lg',
    name: 'Malai Boti Loaded Fries (Large)',
    description: 'Large shareable platter loaded with melt-in-the-mouth chicken malai boti, white garlic cream sauce, and custom cheese layers.',
    price: 499,
    category: 'loaded',
    tags: ['Creamy & Mild', 'Large'],
    spicyLevel: 0,
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-popcorn-lg',
    name: 'Popcorn Chicken Loaded Fries (Large)',
    description: 'Huge platter of golden crispy fries topped with heaps of crunchy popcorn chicken bites, honey mustard, and cheese sauce.',
    price: 499,
    category: 'loaded',
    tags: ['Crunchy Delight', 'Large'],
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loaded-dragon-lg',
    name: 'Dragon Loaded Fries (Large)',
    description: 'Large shareable platter of fire-level fries drenched in signature hot pepper Dragon sauce, chili flakes, and liquid cheddar cheese.',
    price: 499,
    category: 'loaded',
    tags: ['Extra Spicy', 'Fire', 'Large'],
    spicyLevel: 3,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800'
  },

  // --- PLAIN FRIES (Regular: 249, Large: 299) ---
  {
    id: 'plain-fries-reg',
    name: 'Plain Fries (Regular)',
    description: 'Freshly hand-cut, double-fried crisp golden potatoes, seasoned lightly with pure sea salt.',
    price: 249,
    category: 'classics',
    tags: ['Vegan', 'Classic', 'Regular'],
    spicyLevel: 0,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'plain-fries-lg',
    name: 'Plain Fries (Large)',
    description: 'A generous shareable portion of hand-cut golden fries, seasoned only with pure sea salt.',
    price: 299,
    category: 'classics',
    tags: ['Vegan', 'Classic', 'Large'],
    spicyLevel: 0,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&q=80&w=800'
  },

  // --- SAUCY / MASALA FRIES (Regular: 299, Large: 349) ---
  {
    id: 'saucy-masala-reg',
    name: 'Saucy / Masala Fries (Regular)',
    description: 'Crispy golden fries tossed in our premium house masala spices and drizzled with your choice of warm sauce.',
    price: 299,
    category: 'classics',
    tags: ['Spiced', 'Local Favorite', 'Regular'],
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1605493743488-83125e75941e?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'saucy-masala-lg',
    name: 'Saucy / Masala Fries (Large)',
    description: 'Large shareable fries tossed in aromatic custom masala blend, drizzled with savory house special dips.',
    price: 349,
    category: 'classics',
    tags: ['Spiced', 'Local Favorite', 'Large'],
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1605493743488-83125e75941e?auto=format&fit=crop&q=80&w=800'
  },

  // --- SIDES & WRAPS ---
  {
    id: 'chilli-charger-wings',
    name: 'Chilli Charger Wings (6 Pcs)',
    description: 'Six succulent, crispy-fried bone-in chicken wings tossed in our sweet and fiery home-glazed chilli sauce.',
    price: 499,
    category: 'sides',
    tags: ['Wings Lover', 'Fiery', 'Side'],
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800',
    popular: true
  },
  {
    id: 'classic-crunchy-wrap',
    name: 'Classic Crunchy Wrap',
    description: 'Toasted flour tortilla wrap loaded with crispy chicken strip, fresh lettuce, tomatoes, and a generous splash of dynamite sauce.',
    price: 499,
    category: 'sides',
    tags: ['Wrap Specialty', 'Toasted'],
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1626700051175-6518c4793f06?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hot-shorts',
    name: 'Hot Shorts (6 Pcs)',
    description: 'Six pieces of crispy golden bite-sized spicy chicken shorts, seasoned with local fire spices.',
    price: 399,
    category: 'sides',
    tags: ['Chicken Bites', 'Spicy'],
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cheese-balls',
    name: 'Cheese Balls (6 Pcs)',
    description: 'Six crispy breaded balls stuffed with premium melting cheddar and mozzarella cheese that stretches with every bite.',
    price: 349,
    category: 'sides',
    tags: ['Cheese Bomb', 'Crispy'],
    spicyLevel: 0,
    image: 'https://images.unsplash.com/photo-1548340748-6d2b6d628a3a?auto=format&fit=crop&q=80&w=800',
    popular: true
  },

  // --- SAUCES & MASALAS (Rs. 50 Additional) ---
  {
    id: 'sauce-chipotle',
    name: 'Chipotle Dip',
    description: 'Smoky, creamy jalapeño barbecue dip that pairs wonderfully with plain fries.',
    price: 50,
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-garlic-mayo',
    name: 'Garlic Mayo Dip',
    description: 'Creamy roasted garlic mayonnaise, rich and smooth with fine herb accents.',
    price: 50,
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-honey-mustard',
    name: 'Honey Mustard Dip',
    description: 'Sweet, tangy mustard sauce mixed with wild organic honey for a smooth finish.',
    price: 50,
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-boom-boom',
    name: 'BOOM BOOM Sauce Dip',
    description: 'A special spicy-savory street dip that gives an extra explosion of flavor.',
    price: 50,
    category: 'sauces',
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-crazy-dynamite',
    name: 'Crazy Dynamite Dip',
    description: 'Our world-famous golden sweet-and-spicy sriracha mayo fusion.',
    price: 50,
    category: 'sauces',
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-bbq',
    name: 'Smoked BBQ Dip',
    description: 'Classic rich hickory-smoked sweet barbecue sauce.',
    price: 50,
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-five-fries-special',
    name: 'Five Fries Special Dip',
    description: 'A secret blend of 5 distinct cream sauces and premium ground spices.',
    price: 50,
    category: 'sauces',
    spicyLevel: 1,
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-taco-spice',
    name: 'Taco Spice Powder',
    description: 'Mexican taco seasoning shaker to dust onto your hot golden fries.',
    price: 50,
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-fajita-spice',
    name: 'Fajita Spice Powder',
    description: 'Tangy bell-pepper and lime-infused fajita shaker seasoning.',
    price: 50,
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'sauce-peri-peri',
    name: 'Peri Peri Shaker',
    description: 'Hot African bird-eye chili rub seasoning for an authentic heat blast.',
    price: 50,
    category: 'sauces',
    spicyLevel: 2,
    image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&q=80&w=300'
  }
];
