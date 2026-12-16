// Catering details exactly as on the current /catering page.
import type { ImageMetadata } from 'astro';
import small from '../assets/brand/small-tray.png';
import medium from '../assets/brand/medium-tray.png';
import large from '../assets/brand/large-tray.png';
import sidesImg from '../assets/brand/catering-sides.png';

export interface Tray {
  name: string;
  description: string;
  price: string;
  image: ImageMetadata;
  alt: string;
}

export const cateringIntro =
  'Longboards makes catering EASY! Easy to order and even easier to serve. Choose from a variety of our best wraps your guests will love. Hot, tasty, filling, and very little clean up!';

export const trays: Tray[] = [
  { name: 'Small Tray', description: '6 wraps cut in half. Up to 2 styles.', price: '$53', image: small, alt: 'Small catering tray of wraps' },
  { name: 'Medium Tray', description: '9 wraps cut in half. Up to 3 styles.', price: '$80', image: medium, alt: 'Medium catering tray of wraps' },
  { name: 'Large Tray', description: '15 wraps cut in half. Up to 5 styles.', price: '$133', image: large, alt: 'Large catering tray of wraps' },
];

export const cateringSides = {
  title: 'Sides',
  price: '$3.29 per',
  items: ['Hummus with pita', 'Maui onion chips', 'Pasta salad', 'Potato salad', 'Side salad', 'White rice', 'Brown rice'],
  image: sidesImg,
  alt: 'Catering sides',
};

export const cateringFaq = [
  {
    q: 'Delivery?',
    a: 'We offer delivery for orders over $180. There is a 5% service charge added to delivery orders.',
  },
  {
    q: 'Sides?',
    a: 'Sides are not included in the tray price. Our catering tray sides are priced per portion, and "family style" is offered for 10 or more sides.',
  },
  {
    q: 'Custom Trays?',
    a: 'OG wraps and trays are available for purchase! There is a $5.99 up-charge per OG in the tray.',
  },
  {
    q: 'Vegan/Vegetarian Options',
    a: 'You can remove any meat from our wraps, and substitute with our veggie blend or tofu! Gluten friendly tortillas are available for $2.99 extra per tortilla.',
  },
];
