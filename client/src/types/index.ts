// BarberPro — TypeScript Interfaces
// Design: Precision Dark — Swiss Minimalism SaaS Premium

export interface BarberShop {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  openingHours: OpeningHours[];
  services: Service[];
  barbers: Barber[];
  isNew?: boolean;
  isFeatured?: boolean;
  totalAppointments: number;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviewCount: number;
  image: string;
  barbershopId: string;
  available: boolean;
  bio: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: string;
  barbershopId: string;
}

export interface OpeningHours {
  day: string;
  dayIndex: number;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  barberId: string;
  barberName: string;
  serviceId: string;
  serviceName: string;
  servicePrice: number;
  barbershopId: string;
  barbershopName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  barbershopId: string;
  totalAppointments: number;
  lastVisit: string;
  totalSpent: number;
  status: 'active' | 'inactive';
  avatar?: string;
  createdAt: string;
}

export interface DashboardStats {
  todayAppointments: number;
  todayAppointmentsChange: number;
  monthlyRevenue: number;
  monthlyRevenueChange: number;
  activeClients: number;
  activeClientsChange: number;
  occupancyRate: number;
  occupancyRateChange: number;
}

export interface RevenueData {
  month: string;
  revenue: number;
  appointments: number;
}

export interface BookingStep {
  id: number;
  title: string;
  completed: boolean;
  active: boolean;
}

export interface BookingState {
  selectedService: Service | null;
  selectedBarber: Barber | null;
  selectedDate: string | null;
  selectedTime: string | null;
  currentStep: number;
}
