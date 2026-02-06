// User Roles
export type UserRole = 'admin' | 'owner' | 'buyer';

// User Interface
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  createdAt: Date;
}

// Property Types
export type PropertyType = 'house' | 'apartment' | 'condo' | 'villa' | 'land' | 'commercial';
export type PropertyStatus = 'available' | 'pending' | 'sold' | 'rented';
export type ListingType = 'sale' | 'rent';

// Property Interface
export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  status: PropertyStatus;
  listingType: ListingType;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number; // in sqft
    yearBuilt?: number;
    parking?: number;
  };
  amenities: string[];
  images: string[];
  ownerId: string;
  ownerName: string;
  createdAt: Date;
  updatedAt: Date;
  featured?: boolean;
}

// Inquiry Interface
export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone?: string;
  message: string;
  status: 'new' | 'read' | 'responded' | 'closed';
  createdAt: Date;
  ownerId: string;
}

// Notification Interface
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'inquiry' | 'payment' | 'system' | 'property';
  read: boolean;
  createdAt: Date;
  link?: string;
}

// Filter Interface
export interface PropertyFilters {
  search?: string;
  city?: string;
  type?: PropertyType | '';
  listingType?: ListingType | '';
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  minBathrooms?: number;
  minArea?: number;
  maxArea?: number;
}

// Payment Interface
export interface Payment {
  id: string;
  userId: string;
  propertyId: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  type: 'listing_fee' | 'featured_fee';
  createdAt: Date;
}

// Auth Context Types
export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

// Notification Context Types
export interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotifications: () => void;
}
