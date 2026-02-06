import { Property, User, Inquiry, Notification } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'admin-1',
    email: 'admin@realestate.com',
    name: 'Admin User',
    role: 'admin',
    phone: '+1 555-0100',
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'owner-1',
    email: 'john@owner.com',
    name: 'John Smith',
    role: 'owner',
    phone: '+1 555-0101',
    createdAt: new Date('2024-02-15'),
  },
  {
    id: 'owner-2',
    email: 'sarah@owner.com',
    name: 'Sarah Johnson',
    role: 'owner',
    phone: '+1 555-0102',
    createdAt: new Date('2024-03-01'),
  },
  {
    id: 'buyer-1',
    email: 'mike@buyer.com',
    name: 'Mike Wilson',
    role: 'buyer',
    phone: '+1 555-0103',
    createdAt: new Date('2024-03-15'),
  },
];

// Property images (using placeholder URLs)
const propertyImages = [
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop',
];

// Mock Properties
export const mockProperties: Property[] = [
  {
    id: 'prop-1',
    title: 'Modern Luxury Villa with Ocean View',
    description: 'Experience coastal living at its finest in this stunning modern villa. Floor-to-ceiling windows offer panoramic ocean views, while the open floor plan creates an airy, sun-drenched atmosphere. The gourmet kitchen features top-of-the-line appliances and a spacious island perfect for entertaining.',
    price: 2850000,
    type: 'villa',
    status: 'available',
    listingType: 'sale',
    address: {
      street: '123 Ocean Drive',
      city: 'Miami Beach',
      state: 'Florida',
      zipCode: '33139',
      country: 'USA',
    },
    features: {
      bedrooms: 5,
      bathrooms: 4,
      area: 4500,
      yearBuilt: 2022,
      parking: 3,
    },
    amenities: ['Pool', 'Smart Home', 'Wine Cellar', 'Home Theater', 'Beach Access', 'Security System'],
    images: [propertyImages[0], propertyImages[1], propertyImages[2]],
    ownerId: 'owner-1',
    ownerName: 'John Smith',
    createdAt: new Date('2024-06-01'),
    updatedAt: new Date('2024-06-01'),
    featured: true,
  },
  {
    id: 'prop-2',
    title: 'Elegant Downtown Penthouse',
    description: 'Live above the city in this sophisticated penthouse offering 360-degree views of the skyline. This exclusive residence features designer finishes throughout, including marble floors, custom lighting, and a private rooftop terrace. Perfect for those who appreciate luxury urban living.',
    price: 1950000,
    type: 'apartment',
    status: 'available',
    listingType: 'sale',
    address: {
      street: '500 Park Avenue',
      city: 'New York',
      state: 'New York',
      zipCode: '10022',
      country: 'USA',
    },
    features: {
      bedrooms: 3,
      bathrooms: 3,
      area: 2800,
      yearBuilt: 2020,
      parking: 2,
    },
    amenities: ['Doorman', 'Gym', 'Rooftop Terrace', 'Concierge', 'Pet Friendly'],
    images: [propertyImages[3], propertyImages[4], propertyImages[5]],
    ownerId: 'owner-1',
    ownerName: 'John Smith',
    createdAt: new Date('2024-05-15'),
    updatedAt: new Date('2024-05-15'),
    featured: true,
  },
  {
    id: 'prop-3',
    title: 'Charming Suburban Family Home',
    description: 'Welcome to your dream family home! This beautifully maintained property sits on a quiet tree-lined street in one of the most sought-after neighborhoods. Features include a renovated kitchen, hardwood floors throughout, and a spacious backyard perfect for summer barbecues.',
    price: 685000,
    type: 'house',
    status: 'available',
    listingType: 'sale',
    address: {
      street: '456 Maple Street',
      city: 'Austin',
      state: 'Texas',
      zipCode: '78701',
      country: 'USA',
    },
    features: {
      bedrooms: 4,
      bathrooms: 2,
      area: 2200,
      yearBuilt: 2015,
      parking: 2,
    },
    amenities: ['Backyard', 'Fireplace', 'Central AC', 'Updated Kitchen', 'Near Schools'],
    images: [propertyImages[1], propertyImages[2], propertyImages[0]],
    ownerId: 'owner-2',
    ownerName: 'Sarah Johnson',
    createdAt: new Date('2024-06-10'),
    updatedAt: new Date('2024-06-10'),
    featured: false,
  },
  {
    id: 'prop-4',
    title: 'Modern Studio Apartment for Rent',
    description: 'Stylish studio in the heart of the city. Recently renovated with modern finishes, in-unit laundry, and abundant natural light. Walking distance to restaurants, shops, and public transportation. Perfect for young professionals.',
    price: 2200,
    type: 'apartment',
    status: 'available',
    listingType: 'rent',
    address: {
      street: '789 Main Street',
      city: 'San Francisco',
      state: 'California',
      zipCode: '94102',
      country: 'USA',
    },
    features: {
      bedrooms: 0,
      bathrooms: 1,
      area: 550,
      yearBuilt: 2019,
      parking: 0,
    },
    amenities: ['In-Unit Laundry', 'Gym Access', 'Rooftop Deck', 'Bike Storage'],
    images: [propertyImages[4], propertyImages[5], propertyImages[3]],
    ownerId: 'owner-2',
    ownerName: 'Sarah Johnson',
    createdAt: new Date('2024-06-15'),
    updatedAt: new Date('2024-06-15'),
    featured: false,
  },
  {
    id: 'prop-5',
    title: 'Luxury Beachfront Condo',
    description: 'Wake up to stunning ocean views in this fully furnished beachfront condo. Features include a gourmet kitchen, spa-like bathroom, and a private balcony overlooking the beach. Access to resort-style amenities including pool, spa, and fitness center.',
    price: 4500,
    type: 'condo',
    status: 'available',
    listingType: 'rent',
    address: {
      street: '100 Beachfront Way',
      city: 'San Diego',
      state: 'California',
      zipCode: '92109',
      country: 'USA',
    },
    features: {
      bedrooms: 2,
      bathrooms: 2,
      area: 1400,
      yearBuilt: 2021,
      parking: 1,
    },
    amenities: ['Beach Access', 'Pool', 'Spa', 'Fitness Center', 'Concierge', 'Furnished'],
    images: [propertyImages[5], propertyImages[0], propertyImages[1]],
    ownerId: 'owner-1',
    ownerName: 'John Smith',
    createdAt: new Date('2024-06-20'),
    updatedAt: new Date('2024-06-20'),
    featured: true,
  },
  {
    id: 'prop-6',
    title: 'Commercial Office Space Downtown',
    description: 'Prime commercial space in the business district. Open floor plan ideal for startups or creative agencies. High ceilings, exposed brick, and modern infrastructure including fiber internet and conference room facilities.',
    price: 8500,
    type: 'commercial',
    status: 'available',
    listingType: 'rent',
    address: {
      street: '222 Business Center',
      city: 'Chicago',
      state: 'Illinois',
      zipCode: '60601',
      country: 'USA',
    },
    features: {
      bedrooms: 0,
      bathrooms: 2,
      area: 3500,
      yearBuilt: 2018,
      parking: 5,
    },
    amenities: ['Conference Room', 'Kitchen', 'High-Speed Internet', 'Security', '24/7 Access'],
    images: [propertyImages[2], propertyImages[3], propertyImages[4]],
    ownerId: 'owner-2',
    ownerName: 'Sarah Johnson',
    createdAt: new Date('2024-06-25'),
    updatedAt: new Date('2024-06-25'),
    featured: false,
  },
];

// Mock Inquiries
export const mockInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    propertyId: 'prop-1',
    propertyTitle: 'Modern Luxury Villa with Ocean View',
    userId: 'buyer-1',
    userName: 'Mike Wilson',
    userEmail: 'mike@buyer.com',
    userPhone: '+1 555-0103',
    message: 'I am very interested in this property. Could we schedule a viewing this weekend?',
    status: 'new',
    createdAt: new Date('2024-06-28'),
    ownerId: 'owner-1',
  },
  {
    id: 'inq-2',
    propertyId: 'prop-2',
    propertyTitle: 'Elegant Downtown Penthouse',
    userId: 'buyer-1',
    userName: 'Mike Wilson',
    userEmail: 'mike@buyer.com',
    userPhone: '+1 555-0103',
    message: 'Is the price negotiable? I would like to discuss financing options.',
    status: 'read',
    createdAt: new Date('2024-06-27'),
    ownerId: 'owner-1',
  },
  {
    id: 'inq-3',
    propertyId: 'prop-3',
    propertyTitle: 'Charming Suburban Family Home',
    userId: 'buyer-1',
    userName: 'Mike Wilson',
    userEmail: 'mike@buyer.com',
    message: 'What schools are in the area? Looking for a family-friendly neighborhood.',
    status: 'responded',
    createdAt: new Date('2024-06-25'),
    ownerId: 'owner-2',
  },
];

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-1',
    userId: 'owner-1',
    title: 'New Inquiry Received',
    message: 'You have a new inquiry for Modern Luxury Villa with Ocean View',
    type: 'inquiry',
    read: false,
    createdAt: new Date('2024-06-28'),
    link: '/dashboard/inquiries',
  },
  {
    id: 'notif-2',
    userId: 'owner-1',
    title: 'Listing Featured',
    message: 'Your property has been featured on the homepage!',
    type: 'property',
    read: true,
    createdAt: new Date('2024-06-27'),
    link: '/properties/prop-1',
  },
];

// Helper functions
export const getPropertyById = (id: string): Property | undefined => {
  return mockProperties.find(p => p.id === id);
};

export const getPropertiesByOwner = (ownerId: string): Property[] => {
  return mockProperties.filter(p => p.ownerId === ownerId);
};

export const getInquiriesByOwner = (ownerId: string): Inquiry[] => {
  return mockInquiries.filter(i => i.ownerId === ownerId);
};

export const getInquiriesByUser = (userId: string): Inquiry[] => {
  return mockInquiries.filter(i => i.userId === userId);
};

export const getFeaturedProperties = (): Property[] => {
  return mockProperties.filter(p => p.featured);
};
