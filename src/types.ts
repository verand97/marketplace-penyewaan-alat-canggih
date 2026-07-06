export interface User {
  id: string;
  name: string;
  avatar: string;
  email: string;
  balance: number;
  isVerified: boolean;
  ktpVerified: boolean;
  faceVerified: boolean;
  insuranceCertId: string | null;
  joinedDate: string;
  rating: number;
}

export interface Item {
  id: string;
  name: string;
  category: 'proyektor' | 'vr_ar' | 'pembersih' | 'pertukangan' | 'lainnya';
  categoryLabel: string;
  description: string;
  specs: string[];
  pricePerDay: number;
  originalPrice: number;
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  ownerRating: number;
  rating: number;
  reviewsCount: number;
  image: string;
  insuranceCoverage: number;
  status: 'available' | 'rented' | 'maintenance';
  gpsCoordinates: { lat: number; lng: number };
  calendarSyncUrl: string;
  utilizationRate: number; // percentage
  earnings: number; // accumulated earnings
}

export interface Booking {
  id: string;
  itemId: string;
  itemName: string;
  itemImage: string;
  pricePerDay: number;
  ownerId: string;
  borrowerId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalPrice: number;
  insuranceFee: number;
  paymentStatus: 'unpaid' | 'paid';
  paymentMethod: string | null;
  verificationStatus: 'none' | 'pending' | 'verified';
  insuranceStatus: 'none' | 'active';
  status: 'payment_pending' | 'verifying' | 'delivery_gps' | 'active_rental' | 'completed' | 'cancelled';
  gpsLocation: { lat: number; lng: number; speed: number; lastUpdated: string };
  trackingRoute: { lat: number; lng: number }[];
  trackingIndex: number;
  ratingByBorrower: number | null;
  reviewByBorrower: string | null;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  type: 'info' | 'success' | 'alert' | 'gps';
  bookingId?: string;
  isRead: boolean;
}

export interface ThirdPartyCalendar {
  id: string;
  platform: 'Google Calendar' | 'iCal' | 'Outlook';
  syncUrl: string;
  lastSynced: string;
  status: 'synced' | 'failed' | 'idle';
}
