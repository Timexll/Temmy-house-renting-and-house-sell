
export type PropertyType = 'house' | 'apartment' | 'condo' | 'townhouse' | 'land' | 'commercial' | 'other';
export type ListingStatus = 'rent' | 'sale';

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  type: PropertyType;
  status: ListingStatus;
  description: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  features: string[];
  ownerId: string;
  isApproved: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  savedProperties: string[];
}
