// Dummy data for the demo
export interface Service {
  id: string;
  name: string;
  provider: string;
  category: string;
  description: string;
  price: number;
  duration: number;
  rating: number;
  reviews: number;
  image: string;
  availability: string[];
}

export type { Service };

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  provider: string;
  customerName: string;
  date: string;
  time: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'completed';
  paymentStatus: 'held' | 'released';
  createdAt: Date;
}

export interface Transaction {
  id: string;
  bookingId: string;
  customerName: string;
  amount: number;
  status: 'held' | 'released' | 'refunded';
  category: string;
  date: Date;
}

export const services: Service[] = [
  {
    id: '1',
    name: 'Hair Styling & Cut',
    provider: 'Luxe Salon & Spa',
    category: 'Beauty & Wellness',
    description: 'Professional hair styling and cutting service. Includes consultation, wash, cut, and styling.',
    price: 45,
    duration: 60,
    rating: 4.9,
    reviews: 128,
    image: '💇‍♀️',
    availability: ['2024-10-28', '2024-10-29', '2024-10-30', '2024-11-01', '2024-11-02']
  },
  {
    id: '2',
    name: 'Deep Tissue Massage',
    provider: 'Tranquil Touch Spa',
    category: 'Beauty & Wellness',
    description: 'Rejuvenating massages and facials. Perfect for relaxation and stress relief.',
    price: 80,
    duration: 90,
    rating: 4.8,
    reviews: 230,
    image: '💆',
    availability: ['2024-10-27', '2024-10-28', '2024-10-30', '2024-11-01']
  },
  {
    id: '3',
    name: 'Home Cleaning Service',
    provider: 'Sparkle Clean Homes',
    category: 'Home Services',
    description: 'Top-rated residential cleaning services. We make your home sparkle!',
    price: 120,
    duration: 180,
    rating: 4.7,
    reviews: 154,
    image: '🧹',
    availability: ['2024-10-28', '2024-10-29', '2024-10-31', '2024-11-01', '2024-11-02']
  },
  {
    id: '4',
    name: 'Kitchen Renovation Consultation',
    provider: 'Oakwood Home Renovations',
    category: 'Home Contractors',
    description: 'Expert home renovation and improvement services. Transform your space!',
    price: 150,
    duration: 120,
    rating: 4.8,
    reviews: 92,
    image: '🏠',
    availability: ['2024-10-29', '2024-10-30', '2024-11-01']
  },
  {
    id: '5',
    name: 'Wedding Planning Service',
    provider: 'Evergreen Events Co.',
    category: 'Event Planning',
    description: 'Professional event planning for weddings, corporate events, and celebrations.',
    price: 500,
    duration: 480,
    rating: 5.0,
    reviews: 210,
    image: '🎉',
    availability: ['2024-11-05', '2024-11-12', '2024-11-19']
  },
  {
    id: '6',
    name: 'Math Tutoring (High School)',
    provider: 'Bright Minds Tutoring',
    category: 'Tutors & Lessons',
    description: 'Expert tutoring for high school and college students. Improve your grades!',
    price: 60,
    duration: 60,
    rating: 4.8,
    reviews: 76,
    image: '📚',
    availability: ['2024-10-28', '2024-10-29', '2024-10-30', '2024-10-31', '2024-11-01']
  },
  {
    id: '7',
    name: 'DJ Services',
    provider: 'Dynamic DJ Services',
    category: 'Events',
    description: 'Professional DJs for any occasion. Make your event unforgettable!',
    price: 350,
    duration: 240,
    rating: 5.0,
    reviews: 88,
    image: '🎵',
    availability: ['2024-11-02', '2024-11-09', '2024-11-16']
  },
  {
    id: '8',
    name: 'Guitar Lessons (Beginner)',
    provider: 'Melody Makers Music',
    category: 'Tutors & Lessons',
    description: 'Guitar, piano, and vocal lessons. Learn from the best!',
    price: 50,
    duration: 60,
    rating: 4.8,
    reviews: 65,
    image: '🎸',
    availability: ['2024-10-28', '2024-10-29', '2024-10-31', '2024-11-01', '2024-11-02']
  }
];

// Initial bookings (will be updated as users book)
export let bookings: Booking[] = [
  {
    id: 'b1',
    serviceId: '1',
    serviceName: 'Hair Styling & Cut',
    provider: 'Luxe Salon & Spa',
    customerName: 'Sarah Johnson',
    date: '2024-10-25',
    time: '10:00 AM',
    amount: 45,
    status: 'completed',
    paymentStatus: 'released',
    createdAt: new Date('2024-10-20')
  },
  {
    id: 'b2',
    serviceId: '2',
    serviceName: 'Deep Tissue Massage',
    provider: 'Tranquil Touch Spa',
    customerName: 'Michael Chen',
    date: '2024-10-26',
    time: '2:00 PM',
    amount: 80,
    status: 'completed',
    paymentStatus: 'released',
    createdAt: new Date('2024-10-22')
  },
  {
    id: 'b3',
    serviceId: '3',
    serviceName: 'Home Cleaning Service',
    provider: 'Sparkle Clean Homes',
    customerName: 'Emily Davis',
    date: '2024-10-27',
    time: '9:00 AM',
    amount: 120,
    status: 'confirmed',
    paymentStatus: 'held',
    createdAt: new Date('2024-10-24')
  }
];

// Initial transactions
export let transactions: Transaction[] = [
  {
    id: 't1',
    bookingId: 'b1',
    customerName: 'Sarah Johnson',
    amount: 45,
    status: 'released',
    category: 'Beauty & Wellness',
    date: new Date('2024-10-25')
  },
  {
    id: 't2',
    bookingId: 'b2',
    customerName: 'Michael Chen',
    amount: 80,
    status: 'released',
    category: 'Beauty & Wellness',
    date: new Date('2024-10-26')
  },
  {
    id: 't3',
    bookingId: 'b3',
    customerName: 'Emily Davis',
    amount: 120,
    status: 'held',
    category: 'Home Services',
    date: new Date('2024-10-27')
  }
];

// Functions to update the data
export function addBooking(booking: Booking) {
  bookings.push(booking);
  
  // Also add to transactions
  const transaction: Transaction = {
    id: `t${transactions.length + 1}`,
    bookingId: booking.id,
    customerName: booking.customerName,
    amount: booking.amount,
    status: 'held',
    category: services.find(s => s.id === booking.serviceId)?.category || 'Other',
    date: booking.createdAt
  };
  transactions.push(transaction);
}

export function getBookings() {
  return bookings;
}

export function getTransactions() {
  return transactions;
}

export function getDashboardStats() {
  const totalEarnings = transactions
    .filter(t => t.status === 'released')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const pendingAmount = transactions
    .filter(t => t.status === 'held')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalTransactions = transactions.length;
  
  const completedBookings = bookings.filter(b => b.status === 'completed').length;
  
  return {
    totalEarnings,
    pendingAmount,
    totalTransactions,
    completedBookings
  };
}

