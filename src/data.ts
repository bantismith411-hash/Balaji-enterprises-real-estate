import { Property, Testimonial } from './types';

export const featuredProperties: Property[] = [
  {
    id: '1',
    title: 'Modern Glass Villa',
    price: '$4,500,000',
    location: 'Beverly Hills, California',
    bedrooms: 5,
    bathrooms: 6,
    area: '8,500 sq ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    type: 'Residential'
  },
  {
    id: '2',
    title: 'Luxury Penthouse',
    price: '$2,850,000',
    location: 'Manhattan, New York',
    bedrooms: 3,
    bathrooms: 3.5,
    area: '3,200 sq ft',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    type: 'Residential'
  },
  {
    id: '3',
    title: 'Premium Office Space',
    price: '$7,200,000',
    location: 'Downtown Chicago',
    bedrooms: 0,
    bathrooms: 4,
    area: '15,000 sq ft',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    type: 'Commercial'
  },
  {
    id: '4',
    title: 'Seaside Estate',
    price: '$12,500,000',
    location: 'Miami Beach, Florida',
    bedrooms: 7,
    bathrooms: 8,
    area: '12,000 sq ft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    type: 'Residential'
  },
  {
    id: '5',
    title: 'Urban Retail Plot',
    price: '$1,950,000',
    location: 'Austin, Texas',
    bedrooms: 0,
    bathrooms: 0,
    area: '5 Acres',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    type: 'Plot'
  },
  {
    id: '6',
    title: 'Contemporary Mansion',
    price: '$8,900,000',
    location: 'Los Angeles, California',
    bedrooms: 6,
    bathrooms: 7.5,
    area: '10,500 sq ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    type: 'Residential'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Homeowner',
    content: 'Balaji Enterprises found us our dream home. Their professionalism and attention to detail are unmatched in the industry.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Property Investor',
    content: 'An incredible partner for commercial investments. Their market insights have been invaluable to my portfolio growth.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  },
  {
    id: '3',
    name: 'Emily Davis',
    role: 'Business Owner',
    content: 'Smooth, transparent, and highly efficient. They handled the leasing of our new corporate office perfectly.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80'
  }
];
