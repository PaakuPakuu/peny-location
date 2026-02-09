export interface Property {
  id: string;
  slug: string;
  title: string;
  type: "maison" | "appartement";
  surface: number;
  bedrooms: number;
  description: string;
  features: string[];
  location: {
    city: string;
    department: string;
    region: string;
    nearbyPlaces: { name: string; distance: string }[];
  };
  images: string[];
  price?: number;
  available: boolean;
}
