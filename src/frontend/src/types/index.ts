export interface Property {
  id: number;
  title: string;
  price: string;
  priceValue: number;
  priceUnit: "Lakh" | "Cr";
  area: string;
  type: "Residential" | "Apartment" | "Commercial";
  location: string;
  badge: "For Sale" | "For Rent" | "Hot Deal";
  description?: string;
  features?: string[];
  image: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
}
