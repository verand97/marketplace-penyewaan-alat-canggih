import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Booking } from '../types';
import { TrackingTracker } from './TrackingTracker';
import { VerificationModal } from './VerificationModal';
import { CreditCard, ShieldCheck, MapPin, CheckCircle, Star, MessageSquare, Clock, ArrowRight, HelpCircle, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ActiveRentals: React.FC = () => {
  const { bookings, payBooking, submitReview, currentUser } = useApp();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showVerification, setShowVerification] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);

  const activeBookings = bookings; // show all active bookings of the user

  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'payment_pending':
        return <span className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">Menunggu Pembayaran</span>;
      case 'verifying':
        return <span className="bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">Verifikasi Profil</span>;
      case 'delivery_gps':
        return <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase animate-pulse">🛰️ Sedang Dikirim</span>;
      case 'active_rental':
        return <span className="bg-[#80FF56]/10 border border-[#80FF56]/20 text-[#80FF56] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">Sewa Aktif (In Use)</span>;
      case 'completed':
        return <span className="bg-gray-500/10 border border-gray-500/20 text-gray-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">Selesai</span>;
      default:
        return <span className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">Dibatalkan</span>;
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewBookingId) {
      submitReview(reviewBookingId, rating, reviewText);
      setReviewBookingId(null);
      setRating(5);
      setReviewText('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg md:text-xl font-sans font-bold text-white tracking-tight">Status Penyewaan Anda</h2>
          <p className="text-xs text-gray-400 mt-1">Kelola pembayaran, verifikasi, lacak pengiriman GPS, dan ulas barang sewaan Anda.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Bookings List Panel */}
        <div className="lg:col-span-5 space-y-4">
          {activeBookings.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl py-12 px-6 text-center">
              <Clock className="h-10 w-10 text-gray-600 mx-auto mb-3" />
              <p className="text-white font-sans font-semibold text-sm">Belum Ada Penyewaan</p>
              <p className="text-gray-500 text-xs mt-1">Telusuri katalog marketplace dan pesan alat canggih pertama Anda!</p>
            </div>
          ) : (
            activeBookings.map((b) => (
              <div
                key={b.id}
                onClick={() => setSelectedBooking(b)}
                className={`bg-white/5 border rounded-2xl p-4 cursor-pointer transition-all ${
                  selectedBooking?.id === b.id
                    ? 'border-[#7F56FF] shadow-lg shadow-[#7F56FF]/10 bg-[#7F56FF]/5'
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex space-x-3">
                  <img
                    src={b.itemImage}
                    alt={b.itemName}
                    className="h-14 w-14 rounded-xl object-cover bg-black/30 shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9px] text-gray-500 font-mono">ID: {b.id.substring(5, 12)}</span>
                      {getStatusBadge(b.status)}
                    </div>
                    <h3 className="text-xs font-bold text-white truncate">{b.itemName}</h3>
                    <p className="text-[10px] text-gray-400 font-mono">
                      {b.startDate} s/d {b.endDate} ({b.totalDays} hari)
                    </p>
                  </div>
                </div>

                {/* Micro Actions alert */}
                {b.status === 'payment_pending' && (
                  <div className="mt-3 bg-yellow-500/5 border border-yellow-500/15 p-2 rounded-lg flex items-center justify-between">
                    <span className="text-[10px] text-yellow-500 font-sans flex items-center">
                      <AlertTriangle className="h-3 w-3 mr-1" /> Membutuhkan pembayaran
                    </span>
                    <span className="text-[10px] font-mono font-bold text-white">
                      Rp {(b.totalPrice + b.insuranceFee).toLocaleString('id-ID')}
                    </span>
                  </div>
                )}

                {b.status === 'verifying' && (
                  <div className="mt-3 bg-orange-500/5 border border-orange-500/15 p-2 rounded-lg flex items-center justify-between">
                    <span className="text-[10px] text-orange-400 font-sans flex items-center">
                      <AlertTriangle className="h-3 w-3 mr-1" /> Unggah KTP & Selfie Wajah
                    </span>
                    <ArrowRight className="h-3 w-3 text-orange-400" />
                  </div>
                )}

                {b.status === 'delivery_gps' && (
                  <div className="mt-3 bg-blue-500/5 border border-blue-500/15 p-2 rounded-lg flex items-center justify-between">
                    <span className="text-[10px] text-blue-400 font-sans flex items-center animate-pulse">
                      <MapPin className="h-3 w-3 mr-1" /> Lacak kurir real-time GPS
                    </span>
                    <span className="text-[9px] font-mono text-gray-400">Kecepatan: {b.gpsLocation.speed} km/h</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Selected Booking Detail Panel */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {selectedBooking ? (
              <motion.div
                key={selectedBooking.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 space-y-6"
              >
                {/* Header info */}
                <div className="flex items-start justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={selectedBooking.itemImage}
                      alt={selectedBooking.itemName}
                      className="h-12 w-12 rounded-xl object-cover bg-black/30"
                    />
                    <div>
                      <h3 className="text-sm font-sans font-bold text-white">{selectedBooking.itemName}</h3>
                      <p className="text-[10px] text-gray-500 font-mono">No. Transaksi: {selectedBooking.id}</p>
                    </div>
                  </div>
                  {getStatusBadge(selectedBooking.status)}
                </div>

                {/* Subsections based on status */}

                {/* 1. PAYMENT PENDING */}
                {selectedBooking.status === 'payment_pending' && (
                  <div className="space-y-4">
                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-3">
                      <h4 className="text-xs font-sans font-bold text-white flex items-center space-x-2">
                        <CreditCard className="h-4 w-4 text-[#7F56FF]" />
                        <span>Rincian Tagihan Sewa</span>
                      </h4>
                      
                      <div className="space-y-2 text-xs font-sans">
                        <div className="flex justify-between text-gray-400">
                          <span>Sewa Alat ({selectedBooking.totalDays} hari x Rp {selectedBooking.pricePerDay.toLocaleString('id-ID')})</span>
                          <span className="font-mono text-white">Rp {selectedBooking.totalPrice.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                          <span>Premi Asuransi Kerusakan AXA (SmartRent)</span>
                          <span className="font-mono text-white">Rp {selectedBooking.insuranceFee.toLocaleString('id-ID')}</span>
                        </div>
                        <div className="border-t border-white/10 pt-2.5 flex justify-between font-bold text-sm">
                          <span className="text-[#80FF56]">Total Harus Dibayar</span>
                          <span className="font-mono text-[#80FF56]">
                            Rp {(selectedBooking.totalPrice + selectedBooking.insuranceFee).toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-500/5 border border-yellow-500/15 p-4 rounded-2xl flex items-start space-x-3">
                      <ShieldCheck className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-sans font-bold text-white">Asuransi Barang Aktif Otomatis</p>
                        <p className="text-[10px] text-gray-400 leading-relaxed mt-0.5">
                          Premi asuransi akan diproses otomatis oleh AXA Indonesia saat pembayaran sukses dilakukan. Hal ini wajib untuk menjamin rasa aman pemilik dan penyewa.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => payBooking(selectedBooking.id, 'SewaCanggih Pay')}
                        id="pay-sc-wallet"
                        className="bg-gradient-to-r from-[#7F56FF] to-indigo-600 hover:from-[#80FF56] hover:to-green-500 hover:text-[#1E1F22] text-white py-3.5 rounded-xl text-xs font-sans font-bold transition-all duration-300 shadow shadow-[#7F56FF]/20"
                      >
                        Bayar via E-Wallet (Rp {(selectedBooking.totalPrice + selectedBooking.insuranceFee).toLocaleString('id-ID')})
                      </button>
                      <button
                        onClick={() => payBooking(selectedBooking.id, 'Virtual Account Mandiri')}
                        id="pay-va"
                        className="bg-white/5 hover:bg-[#7F56FF]/10 border border-white/10 hover:border-[#7F56FF]/40 text-gray-300 hover:text-white py-3.5 rounded-xl text-xs font-sans font-bold transition-all"
                      >
                        Metode Lain (VA Bank)
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. VERIFYING PROFILE */}
                {selectedBooking.status === 'verifying' && (
                  <div className="space-y-4">
                    <div className="bg-orange-500/5 border border-orange-500/15 p-4 rounded-2xl text-center space-y-3">
                      <AlertTriangle className="h-8 w-8 text-orange-400 mx-auto" />
                      <div>
                        <h4 className="text-xs font-sans font-bold text-white">Verifikasi Profil AI Diperlukan</h4>
                        <p className="text-[10px] text-gray-400 leading-normal mt-1 max-w-sm mx-auto">
                          Demi keamanan transaksi peer-to-peer barang mahal, Anda harus memverifikasi identitas asli Anda menggunakan KTP dan pemindaian wajah biometrik sebelum pengiriman diproses.
                        </p>
                      </div>
                      <button
                        onClick={() => setShowVerification(true)}
                        className="bg-orange-500 hover:bg-orange-600 text-white font-sans font-bold py-2.5 px-6 rounded-xl text-xs transition-colors shadow-lg shadow-orange-500/10"
                      >
                        Unggah Dokumen KTP & Selfie Wajah
                      </button>
                    </div>
                  </div>
                )}

                {/* 3. GPS DELIVERY TRACKER */}
                {selectedBooking.status === 'delivery_gps' && (
                  <div className="space-y-4">
                    <TrackingTracker booking={selectedBooking} />
                  </div>
                )}

                {/* 4. ACTIVE RENTAL (IN USE) */}
                {selectedBooking.status === 'active_rental' && (
                  <div className="space-y-4">
                    {/* Active Insurance badge */}
                    <div className="bg-[#80FF56]/10 border border-[#80FF56]/30 p-4 rounded-2xl flex items-start space-x-3">
                      <ShieldCheck className="h-5 w-5 text-[#80FF56] shrink-0" />
                      <div className="space-y-0.5">
                        <p className="text-xs font-sans font-bold text-white">Proteksi Asuransi AXA Aktif</p>
                        <p className="text-[10px] text-gray-300">
                          ID Sertifikat: <span className="font-mono text-[#80FF56] font-bold">AXA-TRX-{selectedBooking.id.substring(5, 10)}</span>
                        </p>
                        <p className="text-[10px] text-gray-400 leading-relaxed mt-1">
                          Barang dilindungi penuh dari benturan, cairan, kebakaran, dan pencurian selama masa penyewaan berlangsung. Harap kembalikan barang tepat waktu sebelum tanggal berakhir.
                        </p>
                      </div>
                    </div>

                    {/* Lease Countdown */}
                    <div className="bg-black/30 border border-white/5 p-4 rounded-2xl flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-[#7F56FF]" />
                        <div>
                          <p className="text-xs font-bold text-white">Masa Sewa Sedang Berjalan</p>
                          <p className="text-[10px] text-gray-500 font-mono">Batas Pengembalian: {selectedBooking.endDate}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-mono font-bold text-[#80FF56]">{selectedBooking.totalDays} Hari</span>
                        <span className="text-[9px] text-gray-500 block">Sisa Waktu</span>
                      </div>
                    </div>

                    {/* Complete Rental Return Trigger */}
                    <button
                      onClick={() => {
                        // set booking status to completed (open review trigger)
                        setReviewBookingId(selectedBooking.id);
                      }}
                      className="w-full bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white py-3 rounded-xl text-xs font-sans font-bold transition-all duration-300"
                    >
                      Kembalikan Barang & Selesaikan Sewa
                    </button>
                  </div>
                )}

                {/* 5. COMPLETED BOOKING */}
                {selectedBooking.status === 'completed' && (
                  <div className="space-y-4">
                    <div className="bg-[#80FF56]/5 border border-[#80FF56]/15 p-5 rounded-2xl text-center space-y-3">
                      <CheckCircle className="h-10 w-10 text-[#80FF56] mx-auto" />
                      <div>
                        <h4 className="text-xs font-sans font-bold text-white">Transaksi Sewa Selesai</h4>
                        <p className="text-[10px] text-gray-400 mt-1">
                          Terima kasih telah menggunakan SewaCanggih! Barang telah berhasil dikembalikan ke pemilik dan dinilai dalam keadaan aman oleh tim inspeksi kurir.
                        </p>
                      </div>
                    </div>

                    {/* Show review if done */}
                    {selectedBooking.ratingByBorrower ? (
                      <div className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-2">
                        <span className="text-[10px] text-gray-500 font-mono">Ulasan Anda</span>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                             <Star
                               key={i}
                               className={`h-3.5 w-3.5 ${
                                 i < (selectedBooking.ratingByBorrower || 0)
                                   ? 'text-yellow-500 fill-yellow-500'
                                   : 'text-gray-700'
                               }`}
                             />
                          ))}
                        </div>
                        <p className="text-xs text-gray-300 italic">"{selectedBooking.reviewByBorrower}"</p>
                      </div>
                    ) : (
                      <div className="bg-[#7F56FF]/5 border border-[#7F56FF]/15 p-4 rounded-2xl text-center">
                        <MessageSquare className="h-5 w-5 text-[#7F56FF] mx-auto mb-2" />
                        <p className="text-xs font-sans font-bold text-white">Berikan Rating & Ulasan</p>
                        <p className="text-[10px] text-gray-400 mb-3">Tulis ulasan tentang performa alat dan pelayanan pemilik untuk mengumpulkan poin komunitas.</p>
                        <button
                          onClick={() => setReviewBookingId(selectedBooking.id)}
                          className="bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white text-[11px] font-sans font-bold py-1.5 px-4 rounded-lg transition-colors"
                        >
                          Tulis Ulasan Sekarang
                        </button>
                      </div>
                    )}
                  </div>
                )}

              </motion.div>
            ) : (
              <div className="bg-white/5 border border-white/10 rounded-2xl py-16 px-6 text-center text-gray-500 text-xs">
                Silakan pilih salah satu daftar penyewaan di sebelah kiri untuk melihat rincian detail, asuransi, pengiriman, dan tracking GPS real-time.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Review Dialog Modal */}
      <AnimatePresence>
        {reviewBookingId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setReviewBookingId(null)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1E1F22] border border-white/10 w-full max-w-md p-6 rounded-3xl shadow-2xl z-10 space-y-4"
            >
              <h3 className="text-base font-sans font-bold text-white flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <span>Nilai Pengalaman Sewa Anda</span>
              </h3>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                {/* Stars selector */}
                <div className="flex items-center justify-center space-x-2 py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1"
                    >
                      <Star
                        className={`h-8 w-8 transition-colors ${
                          star <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div>
                  <label className="text-xs font-sans font-semibold text-gray-300 block mb-1.5">
                    Ulasan Tertulis
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Ceritakan kepuasan Anda terhadap alat canggih ini. Apakah barang berfungsi optimal? Bagaimana koordinasi dengan pemilik?"
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 hover:border-[#7F56FF]/30 focus:border-[#7F56FF] rounded-xl p-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setReviewBookingId(null)}
                    className="w-1/2 bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 py-2.5 rounded-xl text-xs font-sans font-semibold transition-colors"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white py-2.5 rounded-xl text-xs font-sans font-bold transition-all duration-300"
                  >
                    Kirim Penilaian
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Verification Overlay Trigger */}
      <AnimatePresence>
        {showVerification && (
          <VerificationModal onClose={() => setShowVerification(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};
