import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Item } from '../types';
import { Search, SlidersHorizontal, ShieldAlert, Star, ShieldCheck, MapPin, Calendar, Info, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Marketplace: React.FC = () => {
  const { items, createBooking, currentUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Booking form states
  const [startDate, setStartDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1); // default starts tomorrow
    return today.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 3); // default for 2 days
    return tomorrow.toISOString().split('T')[0];
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [createdBookingId, setCreatedBookingId] = useState('');

  // Categories definition
  const categories = [
    { value: 'all', label: 'Semua Alat' },
    { value: 'proyektor', label: 'Proyektor 4K' },
    { value: 'vr_ar', label: 'VR & AR' },
    { value: 'pembersih', label: 'Pembersih Sofa/Karpet' },
    { value: 'pertukangan', label: 'Pertukangan Modern' },
    { value: 'lainnya', label: 'Drone & Kamera' },
  ];

  // Filtering listings
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.specs.some((spec) => spec.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDaysCount = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    return Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;

    const days = getDaysCount();
    const rentalPrice = selectedItem.pricePerDay * days;
    const insurancePrice = Math.round(selectedItem.originalPrice * 0.001 * days);
    const totalCost = rentalPrice + insurancePrice;

    if (currentUser.balance < totalCost) {
      alert(`Saldo tidak mencukupi. Silakan Top Up Saldo Anda terlebih dahulu.`);
      return;
    }

    const booking = createBooking(selectedItem.id, startDate, endDate);
    if (booking) {
      setCreatedBookingId(booking.id);
      setBookingSuccess(true);
      setTimeout(() => {
        setBookingSuccess(false);
        setSelectedItem(null);
      }, 3500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Section */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Cari proyektor 4K, headset VR, alat cuci sofa..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 hover:border-[#7F56FF]/40 focus:border-[#7F56FF] rounded-full pl-12 pr-4 py-2.5 font-sans text-white text-sm placeholder-gray-500 focus:outline-none transition-all"
          />
        </div>

        {/* Category horizontal scroller */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-xs font-sans font-medium whitespace-nowrap transition-all duration-300 ${
                selectedCategory === cat.value
                  ? 'bg-[#7F56FF] text-white border border-[#7F56FF]/30 shadow-[0_0_15px_rgba(127,86,255,0.4)]'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.length === 0 ? (
          <div className="col-span-full bg-white/5 border border-white/10 rounded-2xl py-12 px-4 text-center">
            <ShieldAlert className="h-10 w-10 text-yellow-500 mx-auto mb-3" />
            <p className="text-white font-sans font-semibold text-sm">Alat Canggih Tidak Ditemukan</p>
            <p className="text-gray-500 text-xs mt-1">Coba sesuaikan kata pencarian atau bersihkan filter Anda.</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              onClick={() => setSelectedItem(item)}
              id={`item-card-${item.id}`}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white/5 border border-white/10 hover:border-[#7F56FF]/50 rounded-2xl overflow-hidden cursor-pointer shadow-xl flex flex-col group transition-all duration-300"
            >
              {/* Product Image & Badges */}
              <div className="relative h-48 md:h-52 overflow-hidden bg-[#2D2E32]">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Insurance Protection Badge */}
                <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-md text-[9px] font-mono font-bold text-[#80FF56] border border-[#80FF56]/20 flex items-center shadow-lg">
                  <ShieldCheck className="h-3 w-3 mr-1 shrink-0" />
                  ASURANSI AKTIF
                </span>

                {/* Status Badge */}
                {item.status === 'rented' && (
                  <div className="absolute inset-0 bg-black/75 backdrop-blur-xs flex items-center justify-center">
                    <span className="bg-red-500/10 border border-red-500/30 text-red-400 font-sans font-bold text-xs px-4 py-1.5 rounded-full uppercase tracking-wider">
                      Sedang Disewa
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-[#7F56FF] uppercase tracking-wider">
                      {item.categoryLabel}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-semibold text-white">
                        {item.rating > 0 ? item.rating : 'Baru'}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">
                        ({item.reviewsCount})
                      </span>
                    </div>
                  </div>

                  <h3 className="text-sm font-sans font-bold text-white group-hover:text-[#7F56FF] transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Section */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img
                      src={item.ownerAvatar}
                      alt={item.ownerName}
                      className="h-5 w-5 rounded-full border border-white/10"
                    />
                    <span className="text-[10px] text-gray-400 font-medium max-w-[80px] truncate">
                      {item.ownerName}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] text-gray-500 block leading-none font-mono">Biaya Sewa</span>
                    <span className="text-sm font-mono font-bold text-[#80FF56]">
                      Rp {item.pricePerDay.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] text-gray-400 font-sans">/hari</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Item Detail & Booking Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm"
              onClick={() => !bookingSuccess && setSelectedItem(null)}
            />
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-[#1E1F22] border border-white/10 w-full max-w-4xl p-6 md:p-8 rounded-3xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {bookingSuccess ? (
                /* Booking Success Overlay Screen */
                <div className="text-center py-12 space-y-4">
                  <div className="h-16 w-16 bg-[#80FF56]/10 border border-[#80FF56]/40 text-[#80FF56] rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                    ✓
                  </div>
                  <h3 className="text-xl font-sans font-bold text-white">Sewa Berhasil Dipesan!</h3>
                  <p className="text-gray-400 text-sm max-w-md mx-auto">
                    Kamar penyewaan Anda telah dijadwalkan. Silakan bayar tagihan digital Anda untuk memicu asuransi otomatis dan pengiriman kurir GPS.
                  </p>
                  <div className="bg-black/30 p-4 rounded-2xl max-w-xs mx-auto border border-white/5 font-mono text-xs text-gray-400 text-left space-y-1.5">
                    <p className="text-white font-bold border-b border-white/5 pb-1 mb-1">STRUK RESERVASI</p>
                    <p>ID Transaksi: <span className="text-[#7F56FF] font-bold">{createdBookingId.substring(5, 14)}</span></p>
                    <p>Alat: {selectedItem.name}</p>
                    <p>Mulai: {startDate}</p>
                    <p>Selesai: {endDate}</p>
                    <p className="text-[#80FF56] font-bold">Total Hari: {getDaysCount()} Hari</p>
                  </div>
                  <p className="text-xs text-yellow-500 italic animate-pulse">Menutup jendela reservasi otomatis...</p>
                </div>
              ) : (
                /* Primary Content Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  
                  {/* Left Column: Media & Specs */}
                  <div className="space-y-4">
                    <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-black/40">
                      <img
                        src={selectedItem.image}
                        alt={selectedItem.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-md text-[10px] font-mono font-bold text-[#80FF56] border border-[#80FF56]/30">
                        🛡️ ASURANSI PENUH AKTIF
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-sans font-bold text-gray-400 uppercase tracking-wider">
                        Spesifikasi Teknis
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedItem.specs.map((spec, i) => (
                          <li key={i} className="text-xs font-mono text-gray-300 flex items-start">
                            <span className="text-[#7F56FF] mr-2">•</span>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Owner Card */}
                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={selectedItem.ownerAvatar}
                          alt={selectedItem.ownerName}
                          className="h-10 w-10 rounded-full border border-white/10 shadow"
                        />
                        <div>
                          <p className="text-xs font-bold text-white">{selectedItem.ownerName}</p>
                          <p className="text-[10px] text-gray-500 font-mono">Pemberi Sewa (Lender)</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 justify-end">
                          <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                          <span className="text-xs font-bold text-white">{selectedItem.ownerRating}</span>
                        </div>
                        <span className="text-[9px] text-gray-500 block">Sangat Terpercaya</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Booking Form */}
                  <div className="flex flex-col justify-between space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-mono font-bold text-[#7F56FF] uppercase">
                          {selectedItem.categoryLabel}
                        </span>
                        <button
                          onClick={() => setSelectedItem(null)}
                          className="text-gray-400 hover:text-white"
                        >
                          ✕
                        </button>
                      </div>

                      <h2 className="text-lg md:text-xl font-sans font-bold text-white leading-tight">
                        {selectedItem.name}
                      </h2>
                      
                      <p className="text-xs text-gray-400 leading-relaxed font-sans mt-3">
                        {selectedItem.description}
                      </p>

                      {/* Insurance Info Details */}
                      <div className="bg-[#80FF56]/5 border border-[#80FF56]/15 p-4 rounded-2xl mt-4 space-y-1.5">
                        <div className="flex items-center space-x-2 text-[#80FF56]">
                          <ShieldCheck className="h-4 w-4" />
                          <span className="text-xs font-sans font-bold">Garansi Proteksi Penuh AXA-SmartRent</span>
                        </div>
                        <p className="text-[10px] text-gray-300 font-sans leading-normal">
                          Kerusakan fisik tidak disengaja, pencurian, atau bencana selama masa sewa dijamin sepenuhnya senilai <strong>Rp {selectedItem.originalPrice.toLocaleString('id-ID')}</strong> (100% dari harga retail). Pemilik barang aman, penyewa tenang!
                        </p>
                      </div>
                    </div>

                    {/* Booking Dates Form */}
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 block mb-1">Mulai Sewa</label>
                          <input
                            type="date"
                            required
                            value={startDate}
                            min={new Date().toISOString().split('T')[0]}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#7F56FF]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-mono text-gray-400 block mb-1">Selesai Sewa</label>
                          <input
                            type="date"
                            required
                            value={endDate}
                            min={startDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#7F56FF]"
                          />
                        </div>
                      </div>

                      {/* Price Breakdown Details */}
                      <div className="bg-black/40 border border-white/10 p-4 rounded-2xl space-y-2.5">
                        <div className="flex justify-between text-xs font-sans text-gray-400">
                          <span>Sewa ({getDaysCount()} hari x Rp {selectedItem.pricePerDay.toLocaleString('id-ID')})</span>
                          <span className="font-mono text-white">Rp {(selectedItem.pricePerDay * getDaysCount()).toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between text-xs font-sans text-gray-400">
                          <span className="flex items-center">
                            Premi Asuransi AXA (0.1% barang)
                            <HelpCircle className="h-3 w-3 text-gray-500 ml-1" title="Proteksi kerusakan barang P2P" />
                          </span>
                          <span className="font-mono text-white">Rp {Math.round(selectedItem.originalPrice * 0.001 * getDaysCount()).toLocaleString('id-ID')}</span>
                        </div>
                        <div className="border-t border-white/5 pt-2.5 flex justify-between text-sm font-sans">
                          <span className="text-[#80FF56] font-bold">Total Pembayaran</span>
                          <span className="font-mono font-bold text-[#80FF56]">
                            Rp {(
                              selectedItem.pricePerDay * getDaysCount() +
                              Math.round(selectedItem.originalPrice * 0.001 * getDaysCount())
                            ).toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>

                      {/* Submit reservation */}
                      {selectedItem.status === 'rented' ? (
                        <button
                          type="button"
                          disabled
                          className="w-full bg-red-500/10 border border-red-500/20 text-red-400 py-3 rounded-xl font-sans font-bold text-xs cursor-not-allowed"
                        >
                          TIDAK TERSEDIA - SEDANG DISEWA
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="w-full bg-gradient-to-r from-[#7F56FF] to-indigo-600 hover:from-[#80FF56] hover:to-green-500 hover:text-[#1E1F22] text-white font-sans font-bold py-3.5 rounded-xl transition-all duration-300 shadow-md shadow-[#7F56FF]/20 flex items-center justify-center space-x-2"
                        >
                          <Calendar className="h-4 w-4" />
                          <span>Buat Reservasi Sekarang</span>
                        </button>
                      )}
                    </form>
                  </div>

                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
