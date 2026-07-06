/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { Marketplace } from './components/Marketplace';
import { ActiveRentals } from './components/ActiveRentals';
import { OwnerDashboard } from './components/OwnerDashboard';
import { Sparkles, Calendar, ShieldCheck, MapPin, Radio, HeartHandshake, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AppContent: React.FC = () => {
  const { activeRole, bookings } = useApp();
  const [borrowerTab, setBorrowerTab] = useState<'explore' | 'rentals'>('explore');

  const pendingPaymentsCount = bookings.filter((b) => b.status === 'payment_pending').length;
  const activeDeliveriesCount = bookings.filter((b) => b.status === 'delivery_gps' || b.status === 'active_rental').length;

  return (
    <div className="min-h-screen bg-[#1E1F22] text-white flex flex-col font-sans select-none antialiased selection:bg-[#7F56FF] selection:text-white pb-12">
      {/* Top Header Navigation */}
      <Navigation />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-6 space-y-6">
        
        {/* Borrower Perspective */}
        {activeRole === 'borrower' ? (
          <div className="space-y-6">
            {/* Perspective Greeting Card */}
            <div className="bg-gradient-to-r from-indigo-950/40 to-slate-900/40 border border-[#7F56FF]/15 p-5 rounded-3xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-base md:text-lg font-sans font-bold text-white flex items-center">
                  <Sparkles className="h-4 w-4 mr-2 text-[#80FF56] animate-pulse" />
                  <span>Halo, Selamat Datang di Marketplace SewaCanggih!</span>
                </h2>
                <p className="text-xs text-gray-400">
                  Temukan alat canggih harian yang jarang Anda gunakan tapi mahal. Hemat pengeluaran dengan asuransi penuh P2P.
                </p>
              </div>

              {/* Sub tabs for Borrower */}
              <div className="bg-black/40 p-1 rounded-xl border border-gray-800 flex items-center shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => setBorrowerTab('explore')}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all ${
                    borrowerTab === 'explore'
                      ? 'bg-[#7F56FF] text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  🔍 Cari Alat
                </button>
                <button
                  onClick={() => setBorrowerTab('rentals')}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-sans font-semibold transition-all flex items-center justify-center space-x-1.5 ${
                    borrowerTab === 'rentals'
                      ? 'bg-[#7F56FF] text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span>📦 Sewa Saya</span>
                  {(pendingPaymentsCount > 0 || activeDeliveriesCount > 0) && (
                    <span className="h-4 px-1 rounded-full bg-[#80FF56] text-[9px] font-bold text-[#1E1F22] flex items-center justify-center min-w-4">
                      {pendingPaymentsCount + activeDeliveriesCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Sub View conditional render */}
            <AnimatePresence mode="wait">
              <motion.div
                key={borrowerTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {borrowerTab === 'explore' ? <Marketplace /> : <ActiveRentals />}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* Owner Perspective */
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-slate-900/40 to-[#7F56FF]/5 border border-[#7F56FF]/15 p-5 rounded-3xl">
              <h2 className="text-base md:text-lg font-sans font-bold text-white flex items-center">
                <HeartHandshake className="h-5 w-5 mr-2 text-[#7F56FF]" />
                <span>Konsol Pemilik Alat (Lender Dashboard)</span>
              </h2>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Pantau utilisasi alat rumah tangga canggih Anda, tinjau performa bulanan, dan kelola sinkronisasi otomatis kalender Airbnb/iCal pihak ketiga.
              </p>
            </div>

            {/* Owner Dashboard visual */}
            <OwnerDashboard />
          </div>
        )}

        {/* Floating Demo Simulation Guide Banner at bottom */}
        <div className="bg-gradient-to-r from-black/50 to-indigo-950/20 border border-gray-800 p-4 rounded-2xl flex flex-col md:flex-row items-center gap-4 text-center md:text-left shadow-lg">
          <div className="h-10 w-10 bg-[#7F56FF]/10 text-[#7F56FF] border border-[#7F56FF]/20 rounded-xl flex items-center justify-center shrink-0">
            <Radio className="h-5 w-5 animate-pulse text-[#80FF56]" />
          </div>
          <div className="flex-1 space-y-1">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Petunjuk Simulasi Transaksi (P2P Demo)</h4>
            <p className="text-[11px] text-gray-400 leading-normal">
              1. Di tab <strong>Penyewa</strong>, pilih alat (misal: <em>Epson 4K Projector</em>) &gt; klik <strong>Buat Reservasi</strong>.<br />
              2. Masuk ke tab <strong>Sewa Saya</strong> &gt; Klik <strong>Bayar via E-wallet</strong>. Asuransi otomatis aktif.<br />
              3. Klik <strong>Unggah Dokumen KTP & Selfie</strong> (simulasi verifikasi AI SecureRent).<br />
              4. Selamat! Kurir GPS akan mulai bergerak mengantarkan alat ke rumah Anda secara real-time pada peta.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
