import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Item, Booking, Notification, ThirdPartyCalendar } from '../types';
import { mockUsers, mockItems, mockNotifications, defaultCalendars, gpsRoutes } from '../data/mockData';

interface AppContextType {
  currentUser: User;
  activeRole: 'borrower' | 'lender';
  items: Item[];
  bookings: Booking[];
  notifications: Notification[];
  calendars: ThirdPartyCalendar[];
  toggleRole: () => void;
  addListing: (listing: Omit<Item, 'id' | 'ownerId' | 'ownerName' | 'ownerAvatar' | 'ownerRating' | 'rating' | 'reviewsCount' | 'earnings' | 'utilizationRate' | 'gpsCoordinates' | 'status'>) => void;
  createBooking: (itemId: string, startDate: string, endDate: string) => Booking | null;
  payBooking: (bookingId: string, method: string) => void;
  verifyIdentity: (ktpData: string, faceData: string) => void;
  submitReview: (bookingId: string, rating: number, review: string) => void;
  addNotification: (title: string, body: string, type: 'info' | 'success' | 'alert' | 'gps', bookingId?: string) => void;
  markNotificationsAsRead: () => void;
  addCalendarSync: (platform: 'Google Calendar' | 'iCal' | 'Outlook', syncUrl: string) => void;
  triggerCalendarSync: (calendarId: string) => void;
  removeCalendarSync: (calendarId: string) => void;
  addWalletBalance: (amount: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from LocalStorage or fall back to mock data
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('sc_current_user');
    return saved ? JSON.parse(saved) : mockUsers[0];
  });

  const [activeRole, setActiveRole] = useState<'borrower' | 'lender'>(() => {
    const saved = localStorage.getItem('sc_active_role');
    return (saved as 'borrower' | 'lender') || 'borrower';
  });

  const [items, setItems] = useState<Item[]>(() => {
    const saved = localStorage.getItem('sc_items');
    return saved ? JSON.parse(saved) : mockItems;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('sc_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('sc_notifications');
    return saved ? JSON.parse(saved) : mockNotifications;
  });

  const [calendars, setCalendars] = useState<ThirdPartyCalendar[]>(() => {
    const saved = localStorage.getItem('sc_calendars');
    return saved ? JSON.parse(saved) : defaultCalendars;
  });

  // Persist states to local storage on change
  useEffect(() => {
    localStorage.setItem('sc_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sc_active_role', activeRole);
  }, [activeRole]);

  useEffect(() => {
    localStorage.setItem('sc_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('sc_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('sc_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sc_calendars', JSON.stringify(calendars));
  }, [calendars]);

  // GPS real-time tracker simulation interval
  useEffect(() => {
    const activeTrackingBookings = bookings.filter((b) => b.status === 'delivery_gps');
    if (activeTrackingBookings.length === 0) return;

    const interval = setInterval(() => {
      setBookings((prevBookings) => {
        let updated = false;
        const nextBookings = prevBookings.map((b) => {
          if (b.status === 'delivery_gps') {
            updated = true;
            const route = b.trackingRoute;
            const nextIdx = b.trackingIndex + 1;

            if (nextIdx >= route.length) {
              // Reached destination! Transition to "active_rental"
              // Trigger notification
              setTimeout(() => {
                addNotification(
                  '📦 Barang Telah Sampai!',
                  `Unit ${b.itemName} telah diserahterimakan ke lokasi Anda. Masa sewa aktif dimulai sekarang!`,
                  'success',
                  b.id
                );
              }, 100);

              // Update item status in listings as well (marked as rented)
              setItems((prevItems) =>
                prevItems.map((item) =>
                  item.id === b.itemId ? { ...item, status: 'rented' } : item
                )
              );

              return {
                ...b,
                status: 'active_rental',
                trackingIndex: route.length - 1,
                gpsLocation: {
                  lat: route[route.length - 1].lat,
                  lng: route[route.length - 1].lng,
                  speed: 0,
                  lastUpdated: new Date().toLocaleTimeString(),
                },
              };
            } else {
              // Move along the route
              const nextCoords = route[nextIdx];
              // Simulate small speed variations
              const simulatedSpeed = Math.floor(25 + Math.random() * 20); // 25-45 km/h

              if (nextIdx === Math.floor(route.length / 2)) {
                setTimeout(() => {
                  addNotification(
                    '📍 Kurir Mendekati Lokasi',
                    `Kurir pengirim ${b.itemName} berjarak sekitar 1.5 km lagi dari lokasi Anda.`,
                    'gps',
                    b.id
                  );
                }, 100);
              }

              return {
                ...b,
                trackingIndex: nextIdx,
                gpsLocation: {
                  lat: nextCoords.lat,
                  lng: nextCoords.lng,
                  speed: simulatedSpeed,
                  lastUpdated: new Date().toLocaleTimeString(),
                },
              };
            }
          }
          return b;
        });

        return updated ? nextBookings : prevBookings;
      });
    }, 4500); // Progress every 4.5 seconds

    return () => clearInterval(interval);
  }, [bookings]);

  // Helper to add a notification
  const addNotification = (title: string, body: string, type: 'info' | 'success' | 'alert' | 'gps', bookingId?: string) => {
    const newNotif: Notification = {
      id: `notif_${Date.now()}`,
      title,
      body,
      timestamp: new Date().toISOString(),
      type,
      bookingId,
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const toggleRole = () => {
    setActiveRole((prev) => (prev === 'borrower' ? 'lender' : 'borrower'));
  };

  const addWalletBalance = (amount: number) => {
    setCurrentUser((prev) => ({
      ...prev,
      balance: prev.balance + amount,
    }));
    addNotification(
      '💰 Top Up Saldo Berhasil',
      `Selamat! Saldo e-wallet Anda berhasil ditambahkan sebesar Rp ${amount.toLocaleString('id-ID')}.`,
      'success'
    );
  };

  const addListing = (listing: Omit<Item, 'id' | 'ownerId' | 'ownerName' | 'ownerAvatar' | 'ownerRating' | 'rating' | 'reviewsCount' | 'earnings' | 'utilizationRate' | 'gpsCoordinates' | 'status'>) => {
    const newItem: Item = {
      ...listing,
      id: `item_${Date.now()}`,
      ownerId: 'user_lender',
      ownerName: 'Budi Hermawan', // Owner is always Budi in this demo
      ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
      ownerRating: 4.9,
      rating: 0,
      reviewsCount: 0,
      earnings: 0,
      utilizationRate: 0,
      status: 'available',
      gpsCoordinates: { lat: -6.2297 + (Math.random() - 0.5) * 0.05, lng: 106.8159 + (Math.random() - 0.5) * 0.05 }, // randomize near South Jakarta
    };

    setItems((prev) => [newItem, ...prev]);
    addNotification(
      '✅ Alat Berhasil Didaftarkan',
      `Alat "${newItem.name}" kini telah aktif dan terdaftar di marketplace. Fitur sinkronisasi kalender iCal juga otomatis aktif.`,
      'success'
    );
  };

  const createBooking = (itemId: string, startDate: string, endDate: string): Booking | null => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return null;

    const start = new Date(startDate);
    const end = new Date(endDate);
    const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));
    const totalPrice = item.pricePerDay * totalDays;
    
    // Insurance fee is 2% of the price per day, or a flat safe premium (e.g., 0.1% of item's original value per day)
    const insuranceFee = Math.round(item.originalPrice * 0.001 * totalDays);

    const route = gpsRoutes[item.id] || gpsRoutes['item_1']; // fallback route

    const newBooking: Booking = {
      id: `book_${Date.now()}`,
      itemId: item.id,
      itemName: item.name,
      itemImage: item.image,
      pricePerDay: item.pricePerDay,
      ownerId: item.ownerId,
      borrowerId: currentUser.id,
      startDate,
      endDate,
      totalDays,
      totalPrice,
      insuranceFee,
      paymentStatus: 'unpaid',
      paymentMethod: null,
      verificationStatus: currentUser.isVerified ? 'verified' : 'none',
      insuranceStatus: 'none',
      status: 'payment_pending',
      gpsLocation: {
        lat: route[0].lat,
        lng: route[0].lng,
        speed: 0,
        lastUpdated: new Date().toLocaleTimeString(),
      },
      trackingRoute: route,
      trackingIndex: 0,
      ratingByBorrower: null,
      reviewByBorrower: null,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    addNotification(
      '🛒 Reservasi Baru Dibuat',
      `Reservasi untuk ${item.name} berhasil dibuat. Silakan lakukan pembayaran digital untuk mengaktifkan asuransi barang.`,
      'info',
      newBooking.id
    );

    return newBooking;
  };

  const payBooking = (bookingId: string, method: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const billingTotal = booking.totalPrice + booking.insuranceFee;

    if (currentUser.balance < billingTotal) {
      addNotification(
        '❌ Pembayaran Gagal',
        `Saldo e-wallet Anda tidak mencukupi untuk melakukan pembayaran sewa ${booking.itemName}.`,
        'alert',
        bookingId
      );
      return;
    }

    // Deduct balance
    setCurrentUser((prev) => ({
      ...prev,
      balance: prev.balance - billingTotal,
    }));

    // Update Owner's earnings and inventory stats in mock
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === booking.itemId) {
          const newEarnings = item.earnings + booking.totalPrice;
          const currentCount = item.reviewsCount + 1;
          const newUtil = Math.min(95, item.utilizationRate + 12);
          return {
            ...item,
            earnings: newEarnings,
            utilizationRate: newUtil,
          };
        }
        return item;
      })
    );

    // Update Lender's balance if we simulate lender
    // Update booking state
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          // If the user is already verified, we skip verification straight to GPS Shipping!
          const nextStatus = currentUser.isVerified ? 'delivery_gps' : 'verifying';
          const verificationState = currentUser.isVerified ? 'verified' : 'none';

          setTimeout(() => {
            addNotification(
              '💳 Pembayaran Berhasil',
              `Sewa ${b.itemName} sebesar Rp ${(b.totalPrice + b.insuranceFee).toLocaleString('id-ID')} telah dikonfirmasi via ${method}.`,
              'success',
              b.id
            );

            // Trigger insurance auto-activate notification
            addNotification(
              '🛡️ Proteksi Asuransi Aktif',
              `Asuransi barang AXA-SmartRent telah aktif melindungi ${b.itemName} Anda dari kerusakan tidak disengaja.`,
              'success',
              b.id
            );

            if (!currentUser.isVerified) {
              addNotification(
                '👤 Verifikasi Identitas Diperlukan',
                `Sebelum barang dikirim, harap selesaikan Verifikasi Identitas KTP & Wajah di tab Active Rentals.`,
                'alert',
                b.id
              );
            } else {
              addNotification(
                '🚀 Pengiriman GPS Dimulai',
                `Kurir kami sedang bersiap mengirim barang. Lacak pengiriman secara real-time.`,
                'gps',
                b.id
              );
            }
          }, 200);

          return {
            ...b,
            paymentStatus: 'paid',
            paymentMethod: method,
            insuranceStatus: 'active',
            verificationStatus: verificationState as 'verified' | 'none',
            status: nextStatus as any,
          };
        }
        return b;
      })
    );
  };

  const verifyIdentity = (ktpData: string, faceData: string) => {
    // Simulate verification
    setCurrentUser((prev) => ({
      ...prev,
      isVerified: true,
      ktpVerified: true,
      faceVerified: true,
      insuranceCertId: 'INS-TRX-' + Math.floor(1000 + Math.random() * 9000),
    }));

    addNotification(
      '🌟 Verifikasi AI Sukses',
      'Identitas KTP & Pencocokan Wajah Anda 100% tervalidate secara real-time oleh sistem AI SecureRent.',
      'success'
    );

    // Update any bookings that are waiting for verification
    setBookings((prev) => {
      let matched = false;
      const updated = prev.map((b) => {
        if (b.status === 'verifying') {
          matched = true;
          setTimeout(() => {
            addNotification(
              '🚚 Barang Segera Dikirim',
              `Karena verifikasi Anda berhasil, unit ${b.itemName} Anda telah diserahkan ke kurir untuk pengiriman.`,
              'gps',
              b.id
            );
          }, 300);
          return {
            ...b,
            verificationStatus: 'verified',
            status: 'delivery_gps',
          };
        }
        return b;
      });
      return matched ? updated : prev;
    });
  };

  const submitReview = (bookingId: string, rating: number, review: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          // Update item's aggregate rating
          setItems((prevItems) =>
            prevItems.map((item) => {
              if (item.id === b.itemId) {
                const currentTotal = item.rating * item.reviewsCount;
                const newCount = item.reviewsCount + 1;
                const newRating = parseFloat(((currentTotal + rating) / newCount).toFixed(1));
                return {
                  ...item,
                  rating: newRating,
                  reviewsCount: newCount,
                };
              }
              return item;
            })
          );

          addNotification(
            '⭐ Ulasan Terkirim',
            `Terima kasih telah memberikan ulasan bintang ${rating} untuk ${b.itemName}. Kontribusi Anda menguatkan kepercayaan komunitas P2P!`,
            'success',
            bookingId
          );

          return {
            ...b,
            status: 'completed',
            ratingByBorrower: rating,
            reviewByBorrower: review,
          };
        }
        return b;
      })
    );
  };

  const markNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const addCalendarSync = (platform: 'Google Calendar' | 'iCal' | 'Outlook', syncUrl: string) => {
    const newCal: ThirdPartyCalendar = {
      id: `cal_${Date.now()}`,
      platform,
      syncUrl,
      lastSynced: new Date().toISOString(),
      status: 'synced',
    };
    setCalendars((prev) => [...prev, newCal]);
    addNotification(
      '🗓️ Sinkronisasi Kalender Aktif',
      `Kalender ${platform} berhasil disinkronisasikan secara otomatis dengan platform SewaCanggih.`,
      'success'
    );
  };

  const triggerCalendarSync = (calendarId: string) => {
    setCalendars((prev) =>
      prev.map((c) => {
        if (c.id === calendarId) {
          return {
            ...c,
            lastSynced: new Date().toISOString(),
            status: 'synced',
          };
        }
        return c;
      })
    );
    addNotification(
      '🔄 Kalender Berhasil Disinkronkan',
      'Jadwal penyewaan terbaru telah disinkronkan secara real-time dengan kalender pihak ketiga.',
      'info'
    );
  };

  const removeCalendarSync = (calendarId: string) => {
    setCalendars((prev) => prev.filter((c) => c.id !== calendarId));
    addNotification(
      '🗑️ Sinkronisasi Kalender Diputus',
      'Koneksi sinkronisasi jadwal dengan platform pihak ketiga telah dinonaktifkan.',
      'alert'
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activeRole,
        items,
        bookings,
        notifications,
        calendars,
        toggleRole,
        addListing,
        createBooking,
        payBooking,
        verifyIdentity,
        submitReview,
        addNotification,
        markNotificationsAsRead,
        addCalendarSync,
        triggerCalendarSync,
        removeCalendarSync,
        addWalletBalance,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
