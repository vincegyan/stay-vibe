import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

export interface Property {
  id: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  price: number;
  imageUrl: string;
  isNew?: boolean;
}

export const properties: Property[] = [
  {
    id: "1",
    title: "Cozy Mountain Cabin",
    location: "Aspen, Colorado",
    rating: 4.9,
    reviewCount: 127,
    price: 285,
    imageUrl: property1,
    isNew: true,
  },
  {
    id: "2", 
    title: "Luxury Beachfront Villa",
    location: "Malibu, California",
    rating: 4.8,
    reviewCount: 89,
    price: 650,
    imageUrl: property2,
  },
  {
    id: "3",
    title: "Charming European Apartment",
    location: "Prague, Czech Republic",
    rating: 4.7,
    reviewCount: 203,
    price: 95,
    imageUrl: property3,
  },
  {
    id: "4",
    title: "Desert Modern House",
    location: "Joshua Tree, California",
    rating: 4.9,
    reviewCount: 156,
    price: 320,
    imageUrl: property4,
    isNew: true,
  },
  {
    id: "5",
    title: "Magical Treehouse Retreat",
    location: "Olympic Peninsula, Washington",
    rating: 4.8,
    reviewCount: 94,
    price: 180,
    imageUrl: property5,
  },
  {
    id: "6",
    title: "Industrial Loft Downtown",
    location: "Brooklyn, New York",
    rating: 4.6,
    reviewCount: 78,
    price: 220,
    imageUrl: property6,
  },
  {
    id: "7",
    title: "Modern Tokyo Apartment",
    location: "Shibuya, Tokyo",
    rating: 4.8,
    reviewCount: 156,
    price: 180,
    imageUrl: property1,
  },
  {
    id: "8",
    title: "Traditional Ryokan Suite", 
    location: "Kyoto, Tokyo",
    rating: 4.9,
    reviewCount: 89,
    price: 320,
    imageUrl: property2,
    isNew: true,
  },
  {
    id: "9",
    title: "Luxury Condo in Makati",
    location: "Makati, Manila",
    rating: 4.7,
    reviewCount: 134,
    price: 95,
    imageUrl: property3,
  },
  {
    id: "10",
    title: "Beachfront Villa",
    location: "Boracay, Manila", 
    rating: 4.8,
    reviewCount: 67,
    price: 250,
    imageUrl: property4,
  },
  {
    id: "11",
    title: "Manhattan Penthouse",
    location: "Manhattan, New York",
    rating: 4.9,
    reviewCount: 203,
    price: 850,
    imageUrl: property5,
    isNew: true,
  },
  {
    id: "12",
    title: "Brooklyn Brownstone",
    location: "Park Slope, New York",
    rating: 4.6,
    reviewCount: 145,
    price: 290,
    imageUrl: property6,
  },
];

export const groupPropertiesByCity = () => {
  const grouped = properties.reduce((acc, property) => {
    const city = property.location.split(", ").pop() || "";
    if (!acc[city]) {
      acc[city] = [];
    }
    acc[city].push(property);
    return acc;
  }, {} as Record<string, Property[]>);
  
  return grouped;
};