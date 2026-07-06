import { Item, User, Booking, ThirdPartyCalendar, Notification } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user_borrower',
    name: 'Andi Saputra',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    email: 'andi.saputra@email.com',
    balance: 1500000, // Rp 1.500.000 digital wallet balance
    isVerified: false, // will become true upon uploading KTP & Face
    ktpVerified: false,
    faceVerified: false,
    insuranceCertId: null,
    joinedDate: 'Februari 2026',
    rating: 4.8,
  },
  {
    id: 'user_lender',
    name: 'Budi Hermawan',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    email: 'budi.hermawan@email.com',
    balance: 5400000, // Rp 5.400.000 earnings
    isVerified: true,
    ktpVerified: true,
    faceVerified: true,
    insuranceCertId: 'INS-8821-X99',
    joinedDate: 'September 2025',
    rating: 4.9,
  }
];

export const mockItems: Item[] = [
  {
    id: 'item_1',
    name: 'Epson EH-TW6250 Smart 4K PRO-UHD Projector',
    category: 'proyektor',
    categoryLabel: 'Proyektor 4K',
    description: 'Proyektor bioskop rumah premium dengan resolusi 4K PRO-UHD tajam. Sangat cocok untuk nonton bareng keluarga, nonton pertandingan bola, atau pesta taman malam hari. Sudah dilengkapi Android TV internal, tinggal sambung Wi-Fi dan langsung tonton Netflix/YouTube.',
    specs: [
      'Resolusi 4K PRO-UHD (3840 x 2160)',
      'Tingkat Kecerahan 2.800 Lumens (Sangat terang)',
      'Sistem Operasi Android TV Terintegrasi',
      'Input HDMI 2.0 (eARC) & Wi-Fi Dual Band'
    ],
    pricePerDay: 150000,
    originalPrice: 16500000,
    ownerId: 'user_lender',
    ownerName: 'Budi Hermawan',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    ownerRating: 4.9,
    rating: 4.8,
    reviewsCount: 14,
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=800&q=80',
    insuranceCoverage: 16500000,
    status: 'available',
    gpsCoordinates: { lat: -6.1931, lng: 106.8218 }, // Menteng, Jakarta
    calendarSyncUrl: 'https://calendar.google.com/calendar/ical/epson_tw6250_sync/public/basic.ics',
    utilizationRate: 72,
    earnings: 2700000,
  },
  {
    id: 'item_2',
    name: 'Apple Vision Pro (256GB - Dual Loop Band)',
    category: 'vr_ar',
    categoryLabel: 'Headset VR/AR',
    description: 'Komputer spasial revolusioner dari Apple. Rasakan sensasi bekerja, bermain game, dan menonton film 3D di layar virtual berukuran raksasa. Dilengkapi hand & eye tracking yang sangat presisi tanpa membutuhkan controller fisik. Disewa lengkap dengan travel case dan baterai eksternal.',
    specs: [
      'Chipset Dual M2 & Apple R1 khusus AR',
      'Layar Micro-OLED 23 Juta Piksel (Lebih tajam dari 4K per mata)',
      'Audio Spasial Personal yang dinamis',
      'Sistem Operasi visionOS dengan sinkronisasi iCloud'
    ],
    pricePerDay: 450000,
    originalPrice: 65000000,
    ownerId: 'user_lender',
    ownerName: 'Budi Hermawan',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    ownerRating: 4.9,
    rating: 5.0,
    reviewsCount: 6,
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=800&q=80',
    insuranceCoverage: 65000000,
    status: 'available',
    gpsCoordinates: { lat: -6.1754, lng: 106.8272 }, // Monas, Jakarta
    calendarSyncUrl: 'https://calendar.google.com/calendar/ical/apple_vision_sync/public/basic.ics',
    utilizationRate: 58,
    earnings: 4050000,
  },
  {
    id: 'item_3',
    name: 'Kärcher SE 5.100 Spray Extraction Carpet Cleaner',
    category: 'pembersih',
    categoryLabel: 'Alat Pembersih Profesional',
    description: 'Alat cuci karpet, sofa, dan kasur profesional standard hotel berbintang. Menyemprotkan air campuran sabun khusus hingga ke serat terdalam dan langsung menghisapnya kembali bersama kotoran dan tungau. Sangat cocok untuk membersihkan rumah secara berkala.',
    specs: [
      'Motor hisap kuat 1400 Watt',
      'Sistem 2-Tangki terpisah (4L air bersih, 4L air kotor)',
      'Teknologi nozzle ekstraksi Kärcher (Kering 50% lebih cepat)',
      'Dilengkapi berbagai aksesoris nozzle sofa, kasur, & karpet'
    ],
    pricePerDay: 120000,
    originalPrice: 7800000,
    ownerId: 'user_lender',
    ownerName: 'Budi Hermawan',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    ownerRating: 4.9,
    rating: 4.7,
    reviewsCount: 32,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    insuranceCoverage: 7800000,
    status: 'available',
    gpsCoordinates: { lat: -6.2297, lng: 106.8159 }, // Senopati, Jakarta
    calendarSyncUrl: 'https://calendar.google.com/calendar/ical/karcher_se5100_sync/public/basic.ics',
    utilizationRate: 88,
    earnings: 3840000,
  },
  {
    id: 'item_4',
    name: 'Festool Kapex KS 120 Sliding Compound Miter Saw',
    category: 'pertukangan',
    categoryLabel: 'Alat Pertukangan Modern',
    description: 'Miter saw geser dengan presisi tingkat milimeter untuk pengerjaan interior kayu, alumunium, atau PVC. Memiliki laser pemandu ganda dan penyetelan sudut kemiringan mikro. Sangat disukai oleh pengrajin profesional untuk memotong bevel ganda dengan rapi.',
    specs: [
      'Dual-line Laser untuk penandaan potong presisi kiri & kanan',
      'Kapasitas potong hingga 120 mm (sangat tebal)',
      'Kontrol kecepatan variabel elektronik (1.400 - 3.400 RPM)',
      'Sistem ekstraksi debu hingga 91% bersih'
    ],
    pricePerDay: 200000,
    originalPrice: 22000000,
    ownerId: 'user_lender',
    ownerName: 'Budi Hermawan',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    ownerRating: 4.9,
    rating: 4.9,
    reviewsCount: 8,
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=800&q=80',
    insuranceCoverage: 22000000,
    status: 'available',
    gpsCoordinates: { lat: -6.2088, lng: 106.8456 }, // Salemba, Jakarta
    calendarSyncUrl: 'https://calendar.google.com/calendar/ical/festool_kapex_sync/public/basic.ics',
    utilizationRate: 41,
    earnings: 1600000,
  },
  {
    id: 'item_5',
    name: 'DJI Inspire 3 Cinema Drone (Ready-to-Fly Kit)',
    category: 'lainnya',
    categoryLabel: 'Drone & Kamera',
    description: 'Drone sinematik full-frame 8K profesional untuk kebutuhan produksi video iklan, film, atau dokumentasi arsitektur megah. Mendukung perekaman ProRes RAW, sensor RTK GPS untuk akurasi posisi tingkat centimeter, dan kamera FPV night-vision.',
    specs: [
      'Kamera Zenmuse X9-8K Air Full-Frame gimbal',
      'Perekaman ProRes RAW & CinemaDNG internal',
      'RTK Dual-Antenna GPS (akurasi posisi ultra tinggi)',
      'Transmisi O3 Pro dengan jangkauan hingga 15 KM'
    ],
    pricePerDay: 650000,
    originalPrice: 180000000,
    ownerId: 'user_lender',
    ownerName: 'Budi Hermawan',
    ownerAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    ownerRating: 4.9,
    rating: 4.9,
    reviewsCount: 5,
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    insuranceCoverage: 180000000,
    status: 'available',
    gpsCoordinates: { lat: -6.1214, lng: 106.7741 }, // Pantai Indah Kapuk, Jakarta
    calendarSyncUrl: 'https://calendar.google.com/calendar/ical/dji_inspire_sync/public/basic.ics',
    utilizationRate: 35,
    earnings: 3250000,
  }
];

// Pre-programmed delivery routing simulation points around Central & South Jakarta
export const gpsRoutes: Record<string, { lat: number; lng: number }[]> = {
  item_1: [
    { lat: -6.1931, lng: 106.8218 }, // Menteng Start (Lender Hub)
    { lat: -6.1960, lng: 106.8235 },
    { lat: -6.2005, lng: 106.8250 },
    { lat: -6.2050, lng: 106.8270 }, // Sudirman Crossing
    { lat: -6.2100, lng: 106.8290 },
    { lat: -6.2150, lng: 106.8320 }, // Kuningan Crossing
    { lat: -6.2200, lng: 106.8350 },
    { lat: -6.2250, lng: 106.8380 }, // Tebet Area
    { lat: -6.2285, lng: 106.8420 }, // Borrower's Home (Andi)
  ],
  item_2: [
    { lat: -6.1754, lng: 106.8272 }, // Monas Start (Lender Hub)
    { lat: -6.1800, lng: 106.8285 },
    { lat: -6.1850, lng: 106.8300 }, // Gambir
    { lat: -6.1910, lng: 106.8315 },
    { lat: -6.1980, lng: 106.8330 }, // Cikini
    { lat: -6.2050, lng: 106.8355 },
    { lat: -6.2120, lng: 106.8380 }, // Manggarai
    { lat: -6.2200, lng: 106.8400 },
    { lat: -6.2285, lng: 106.8420 }, // Borrower's Home (Andi)
  ],
  item_3: [
    { lat: -6.2297, lng: 106.8159 }, // Senopati Start (Lender Hub)
    { lat: -6.2310, lng: 106.8200 }, // SCBD
    { lat: -6.2325, lng: 106.8250 }, // Gatot Subroto
    { lat: -6.2315, lng: 106.8310 },
    { lat: -6.2300, lng: 106.8360 }, // Pancoran
    { lat: -6.2290, lng: 106.8400 },
    { lat: -6.2285, lng: 106.8420 }, // Borrower's Home (Andi)
  ],
  item_4: [
    { lat: -6.2088, lng: 106.8456 }, // Salemba Start (Lender Hub)
    { lat: -6.2130, lng: 106.8440 },
    { lat: -6.2170, lng: 106.8425 }, // Matraman
    { lat: -6.2210, lng: 106.8415 },
    { lat: -6.2250, lng: 106.8410 }, // Manggarai Selatan
    { lat: -6.2285, lng: 106.8420 }, // Borrower's Home (Andi)
  ],
  item_5: [
    { lat: -6.1214, lng: 106.7741 }, // PIK Start (Lender Hub)
    { lat: -12.1350, lng: 106.7800 }, // Pluit
    { lat: -6.1500, lng: 106.7900 }, // Grogol
    { lat: -6.1700, lng: 106.8000 }, // Tomang
    { lat: -6.1900, lng: 106.8100 }, // Tanah Abang
    { lat: -6.2050, lng: 106.8200 }, // Karet Semanggi
    { lat: -6.2200, lng: 106.8350 }, // Tebet
    { lat: -6.2285, lng: 106.8420 }, // Borrower's Home (Andi)
  ]
};

export const defaultCalendars: ThirdPartyCalendar[] = [
  {
    id: 'cal_1',
    platform: 'Google Calendar',
    syncUrl: 'https://calendar.google.com/calendar/ical/user_budi_sewa/private-38f32ac/basic.ics',
    lastSynced: '2026-07-06T08:00:00-07:00',
    status: 'synced',
  },
  {
    id: 'cal_2',
    platform: 'iCal',
    syncUrl: 'https://p60-caldav.icloud.com/published/2/MTgwODMwMzM4MTgwODMwM3h_t-Sj',
    lastSynced: '2026-07-06T08:15:00-07:00',
    status: 'synced',
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'notif_1',
    title: 'Verifikasi KTP Berhasil',
    body: 'Sistem AI kami telah berhasil memverifikasi kartu identitas (KTP) Anda. Anda sekarang dapat menyewa barang bernilai tinggi dengan asuransi aktif.',
    timestamp: '2026-07-06T07:30:00-07:00',
    type: 'success',
    isRead: false,
  },
  {
    id: 'notif_2',
    title: 'Asuransi Aktif otomatis',
    body: 'Asuransi barang AXA-SmartRent senilai Rp 16.500.000 telah diaktifkan untuk penyewaan proyektor Anda.',
    timestamp: '2026-07-06T07:45:00-07:00',
    type: 'info',
    isRead: false,
  },
  {
    id: 'notif_3',
    title: 'Kurir Sedang Mengirim Barang',
    body: 'Kurir internal SewaCanggih sedang menuju lokasi Anda membawa Epson 4K Projector. Lacak posisinya secara real-time di halaman booking Anda.',
    timestamp: '2026-07-06T08:10:00-07:00',
    type: 'gps',
    isRead: false,
  }
];
