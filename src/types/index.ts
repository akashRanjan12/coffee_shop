export type MenuCategory =
  | "all"
  | "espresso"
  | "latte"
  | "cold-brew"
  | "tea"
  | "pastries";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "all">;
  image: string;
  rating: number;
  dietary: ("vegan" | "gluten-free" | "dairy-free" | "vegetarian")[];
  featured?: boolean;
  drinkOfDay?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  image: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span?: "tall" | "wide" | "normal";
}

export interface NavLink {
  href: string;
  label: string;
}
