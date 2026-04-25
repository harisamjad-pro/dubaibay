export type Locale = "en" | "ar";

export type PropertyType =
  | "apartment"
  | "villa"
  | "penthouse"
  | "townhouse"
  | "studio"
  | "office";

export type ListingStatus = "active" | "pending" | "sold" | "featured";

export interface Listing {
  id: string;
  user_id: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  price: number;
  currency: "AED" | "USD";
  property_type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  address: string;
  district: string;
  city: string;
  latitude: number;
  longitude: number;
  images: string[];
  amenities: string[];
  status: ListingStatus;
  is_featured: boolean;
  stripe_session_id?: string;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  phone?: string;
  is_agent: boolean;
  created_at: string;
}

export interface ListingFilters {
  property_type?: PropertyType;
  min_price?: number;
  max_price?: number;
  bedrooms?: number;
  district?: string;
  search?: string;
}

export interface MapViewport {
  latitude: number;
  longitude: number;
  zoom: number;
}