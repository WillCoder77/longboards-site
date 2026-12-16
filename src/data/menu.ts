// Menu data parsed from the current longboardswrapsandbowls.com/menu page.
// Images live in src/assets/menu and are resolved with menuImage() so astro:assets can optimise them.
import type { ImageMetadata } from 'astro';

export interface MenuItem {
  name: string;
  description: string;
  /** file name in src/assets/menu */
  image: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  subtitle: string;
  /** file name in src/assets/icons */
  icon: string;
  iconAlt: string;
  items: MenuItem[];
}

const menuImages = import.meta.glob<{ default: ImageMetadata }>('../assets/menu/*.png', { eager: true });
const iconImages = import.meta.glob<{ default: ImageMetadata }>('../assets/icons/*.png', { eager: true });

export function menuImage(file: string): ImageMetadata {
  const m = menuImages[`../assets/menu/${file}`];
  if (!m) throw new Error(`Missing menu image: ${file}`);
  return m.default;
}
export function categoryIcon(file: string): ImageMetadata {
  const m = iconImages[`../assets/icons/${file}`];
  if (!m) throw new Error(`Missing icon: ${file}`);
  return m.default;
}

export const categories: MenuCategory[] = [
  {
    id: "grilled-style",
    name: "Grilled Style",
    subtitle: "Grilled Burrito-Style Wraps with rice (also available in a bowl)",
    icon: "ico-grilled.png",
    iconAlt: "Grilled Style",
    items: [
      { name: "Cabo Chicken", description: "Chicken, guacamole, pepperjack, pico de gallo, rice and chipotle ranch", image: "cabo-chicken.png" },
      { name: "Cabo Steak", description: "Steak, guacamole, pepperjack, pico de gallo, rice and chipotle ranch", image: "cabo-steak.png" },
      { name: "Thai Chicken", description: "Chicken, pepperjack, vegetables, rice and peanut sauce", image: "thai-chicken.png" },
      { name: "Teriyaki Grill", description: "Chicken, mozzarella, vegetables, rice and teriyaki sauce", image: "teriyaki-grill.png" },
      { name: "Wow! Kung Pao", description: "Chicken, peanuts, pepperjack, vegetables, rice, sriracha and spicy chinese sauce", image: "wow-kung-pao.png" },
      { name: "Pork Luau", description: "Pork, pepperjack, pineapples, vegetables, rice and teriyaki sauce", image: "pork-luau.png" },
      { name: "Hot Turkey", description: "Turkey, pepperjack, olives, pico de gallo, rice and chipotle ranch", image: "hot-turkey.png" },
      { name: "Spicy Krab", description: "Krab, peanuts, pepperjack, rice, sriracha and spicy chinese sauce", image: "spicy-krab.png" },
      { name: "5-Alarm Beef", description: "Steak, pepperjack, pico de gallo, rice, spicy chinese and napalm sauce", image: "5-alarm-beef.png" },
      { name: "Viet Wrap", description: "Gluten Friendly tortilla, chicken, rice noodles, lettuce, carrots, green onion, cilantro, mozzarella cheese, sriracha and sweet & spicy sauce", image: "viet-wrap.png" },
      { name: "Shackquitos", description: "Mini sampler wraps with chicken: Cabo, Thai, Teriyaki", image: "shackquitos.png" },
    ],
  },
  {
    id: "cool-style",
    name: "Cool Style",
    subtitle: "Deli-style Wraps with lettuce served cold (also available in a bowl)",
    icon: "ico-cool.png",
    iconAlt: "Cool Style",
    items: [
      { name: "A-Bomb", description: "Turkey, bacon, mozzarella, pico de gallo, hard-boiled egg, lettuce and ranch", image: "a-bomb.png" },
      { name: "Baja Club", description: "Turkey, bacon, guacamole, mozzarella, olives, pico de gallo, lettuce and chipotle ranch", image: "baja-club.png" },
      { name: "Caesar", description: "Chicken, mozzarella, pico de gallo, olives, lettuce, and parmesan sauce", image: "caesar.png" },
      { name: "Tokyo Teriyaki", description: "Chicken, mozzarella, vegetables, lettuce and teriyaki sauce", image: "tokyo-teriyaki.png" },
      { name: "Thai Roll", description: "Chicken, pepperjack, vegetables, thin rice noodles, lettuce and peanut sauce", image: "thai-roll.png" },
      { name: "Smoked Woody", description: "Pork, pepperjack, cucumber, pico de gallo, carrots, pineapples, lettuce and sweet and spicy sauce", image: "smoked-woody.png" },
    ],
  },
  {
    id: "og-style",
    name: "OG Style",
    subtitle: "Bigger Grilled Wraps for Bigger Appetites",
    icon: "ico-og.png",
    iconAlt: "OG Style",
    items: [
      { name: "619", description: "Steak, shrimp, bacon, guacamole, pepperjack, pico de gallo, olives, hard-boiled egg, rice and chipotle ranch", image: "619-wrap.png" },
      { name: "24", description: "Steak, turkey, chicken, egg whites, mozzarella, brown rice, and your choice of sauce", image: "24-wrap.png" },
      { name: "Super A-Bomb", description: "Turkey, chicken, bacon, hard-boiled egg, mozzarella, pico de gallo, lettuce and ranch", image: "super-a-bomb.png" },
      { name: "Samoan", description: "Pork, imitation krab, shrimp, mozzarella, vegetables, pineapples, hard-boiled egg, rice and teriyaki sauce", image: "samoan.png" },
      { name: "Country Boy", description: "Pork, turkey, bacon, garlic potato salad, hard-boiled egg, mozzarella and honey mustard", image: "country-boy.png" },
      { name: "Sushi Wrap", description: "Imitation krab, shrimp, cucumber, guacamole, nori, rice and wasabi mayo", image: "sushi-wrap.png" },
      { name: "Thai Boxer Bowl", description: "Brown rice or white rice, egg whites, vegetables, chicken, shrimp and sweet and spicy sauce. Served with a spring roll", image: "thai-boxer.png" },
    ],
  },
  {
    id: "bowls",
    name: "Bowls",
    subtitle: "Rice noodles, covered in sauce, with vegetables, hard-boiled egg, fried onion, cilantro & chives",
    icon: "ico-bowls.png",
    iconAlt: "Bowls",
    items: [
      { name: "Hot Thai Noodles", description: "Noodle Bowl with chicken, thai peanut sauce and crushed peanuts", image: "hot-thai-noodles.png" },
      { name: "Carne Asada Bowl", description: "Noodle Bowl with steak, bacon, guacamole, pico de gallo and lemon garlic aioli", image: "carne-asada-bowl.png" },
      { name: "Mr. Miyagi Bowl", description: "Rice Bowl, with choice of brown or white rice, chicken, steak, hard boiled egg, vegetables, lettuce, fried onions, cilantro and chives, and teriyaki sauce", image: "mr-miyagi-bowl.png" },
      { name: "Tofu and Veggies", description: "Noodle Bowl with tofu, vegetables and your choice of sauce", image: "tofu-veggies-bowl.png" },
      { name: "Vietnamese Bowl", description: "Noodle Bowl with chicken, sweet and spicy sauce, and sriracha", image: "vietnamese-bowl.png" },
    ],
  },
  {
    id: "salads",
    name: "Salads",
    subtitle: "Big salads with hard-boiled egg, tomatoes, olives, cucumber, carrot, mozzarella, and choice of dressing",
    icon: "ico-salads.png",
    iconAlt: "Salads",
    items: [
      { name: "All Pro", description: "Salad with chicken, turkey, bacon, and choice of dressing", image: "all-pro.png" },
      { name: "Hawaiian Chef", description: "Salad with chicken, imitation krab, turkey, pineapples, and choice of dressing", image: "hawaiian-chef.png" },
    ],
  },
  {
    id: "lil-ones",
    name: "Lil' Ones",
    subtitle: "Kids Wraps, Includes cookies",
    icon: "ico-lils.png",
    iconAlt: "Lil' Ones",
    items: [
      { name: "Mini Quesadilla", description: "Mozzarella and chicken", image: "mini-quesadilla.png" },
      { name: "Lil Awesome", description: "Chicken, mozzarella, rice, bacon, Fritos, choice of sauce", image: "lil-awesome.png" },
      { name: "Smiley Wrap", description: "Turkey, bacon, mozzarella, rice and peanut sauce", image: "smiley-wrap.png" },
      { name: "Lil Rice Bowl", description: "Chicken, mozzarella, carrots, rice, and choice of sauce", image: "lil-rice-bowl.png" },
    ],
  },
  {
    id: "quesadilla-flat-wraps",
    name: "Quesadilla Flat Wraps",
    subtitle: "Quesadilla Style Flat Wraps",
    icon: "ico-quesadilla.png",
    iconAlt: "Quesadilla Flat Wraps",
    items: [
      { name: "Grilled Cheese Quesadilla", description: "Pepperjack, mozzarella, spread cheese, and your choice of meat, vegetables, and sauce", image: "gr-cheese.png" },
      { name: "Chicken Salsa Caesar", description: "Chicken, bacon, mozzarella, olives, pico de gallo, lettuce and parmesan sauce on a spinach tortilla", image: "chhick-salsa-caesar.png" },
      { name: "The Argentine", description: "Steak, shrimp, guacamole, pico de gallo, mozzarella, and chimichurri ranch", image: "argentine.png" },
      { name: "Hummus and Veggies", description: "Hummus, vegetables, olives, pico de gallo, rice, mozzarella and parmesan sauce", image: "hummus_and_veg.png" },
      { name: "Cali Curry Club", description: "Chicken, bacon, pico de gallo, pepperjack, egg, jalapenos and curry ranch sauce", image: "cali-curry-club.png" },
    ],
  },
  {
    id: "hawaiian-sliders",
    name: "Hawaiian Sliders",
    subtitle: "Six Grilled King Hawaiian Rolls, Comes with choice of side",
    icon: "ico-hawaiian.png",
    iconAlt: "Hawaiian Sliders",
    items: [
      { name: "Hawaiian Sliders", description: "6 Hawaiian Sweet Rolls with imitation krab, pork, chicken, mozzarella, pepperjack and your choice of sauce and side", image: "sliders.png" },
    ],
  },
]; 

export const extras = {
  id: 'extras',
  name: 'Extras',
  icon: 'ico-extras.png',
  iconAlt: 'Extras',
  sweets: ["S'mores Wrap", 'Chocolate Chip Cookie'],
  sides: [
    'Garlic Potato Salad',
    'Fresh Pasta Salad',
    'Side Salad',
    'Brown or White Rice',
    'Hummus with Pita',
    'Maui Onion Chips',
    'Spring Roll',
    'Family Style Hummus',
  ],
  sauceBottles: ['Thai Peanut Sauce Bottle', 'Chipotle Ranch Sauce Bottle', '5 Alarm Sauce Bottle', 'Teriyaki Sauce Bottle'],
};

export const sauces = {
  mild: [
    'Teriyaki',
    'Chipotle Ranch',
    'Ranch',
    'Chimichurri Ranch',
    'Curry Ranch',
    'Parmesan',
    'Orange Sauce',
    'Soy Sauce',
    'Honey Mustard',
    'Balsamic Vinaigrette',
  ],
  spicy: [
    'Thai Peanut',
    'Thai Chili Vinaigrette',
    'Sriracha (2-Alarm)',
    'Sambol (3-Alarm)',
    'Napalm (5-Alarm)',
    'Spicy Chinese',
    'Sweet and Spicy',
    'Wasabi Mayo',
  ],
};

export const totalItems = categories.reduce((n, c) => n + c.items.length, 0);
