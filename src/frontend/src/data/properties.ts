import type { Property } from "../types";

export const properties: Property[] = [
  {
    id: 1,
    title: "3 BHK Bungalow",
    price: "₹1.2 Cr",
    priceValue: 1.2,
    priceUnit: "Cr",
    area: "1800 sqft",
    type: "Residential",
    location: "Alkapuri, Vadodara",
    badge: "For Sale",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description:
      "Spacious independent bungalow in the heart of Alkapuri — one of Vadodara's most sought-after residential addresses. Vastu-compliant layout, covered parking, and a private garden.",
    features: [
      "Private Garden",
      "Covered Parking",
      "Vastu-Compliant",
      "24/7 Security",
    ],
  },
  {
    id: 2,
    title: "2 BHK Apartment",
    price: "₹85 L",
    priceValue: 85,
    priceUnit: "Lakh",
    area: "1500 sqft",
    type: "Apartment",
    location: "Gotri, Vadodara",
    badge: "For Rent",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    description:
      "Ready-to-move apartment in a well-maintained complex. Modern kitchen, generous balcony, and close to schools, hospitals, and retail centres.",
    features: ["Ready to Move", "Lift Access", "Power Backup", "Club House"],
  },
  {
    id: 3,
    title: "Commercial Space",
    price: "₹2 Cr",
    priceValue: 2,
    priceUnit: "Cr",
    area: "2500 sqft",
    type: "Commercial",
    location: "Makarpura, Vadodara",
    badge: "For Sale",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
    description:
      "Premium ground-floor commercial unit on a high-footfall arterial road in Makarpura. Ideal for showroom, office, or retail.",
    features: [
      "Ground Floor",
      "High Footfall",
      "Dedicated Parking",
      "Prime Road Frontage",
    ],
  },
  {
    id: 4,
    title: "2 BHK Premium Flat",
    price: "₹95 L",
    priceValue: 95,
    priceUnit: "Lakh",
    area: "1200 sqft",
    type: "Residential",
    location: "Alkapuri, Vadodara",
    badge: "Hot Deal",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    description:
      "Compact, well-designed flat in the upcoming Alkapuri corridor. Excellent connectivity, quiet neighbourhood, and close proximity to leading educational institutions.",
    features: [
      "RERA Approved",
      "Modular Kitchen",
      "Swimming Pool",
      "Gated Community",
    ],
  },
];

export const PHONE_NUMBER = "7572905655";
export const WHATSAPP_LINK = `https://wa.me/91${PHONE_NUMBER}`;
export const CALL_LINK = `tel:+91${PHONE_NUMBER}`;
