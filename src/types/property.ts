export interface Property {
  id: string;
  title: string;
  location: string;
  host: {
    name: string;
    isSuperhost: boolean;
  };
  rating: number;
  reviewCount: number;
  price: number;
  images: string[];
  availableDates: string;
  badge?: 'Guest favorite' | 'Rare find';
  amenities: string[];
}
