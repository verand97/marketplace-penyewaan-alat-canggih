import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Wallet, UserCheck, ShieldCheck, RefreshCw, LogOut, ChevronRight, Info, AlertTriangle, PlusCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navigation: React.FC = () => {
  const {
    currentUser,
    activeRole,
    toggleRole,
    notifications,
    markNotificationsAsRead,
    addWalletBalance,
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('');

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleTopUp = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(topUpAmount);
    if (!isNaN(amount) && amount > 0) {
      addWalletBalance(amount);
      setWalletOpen(false);
      setTopUpAmount('');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#1E1F22] border-b border-white/10 h-16 px-4 md:px-8 flex items-center justify-between shrink-0">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#7F56FF] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(127,86,255,0.4)] shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h1 className="text-white font-sans font-bold tracking-tight text-sm md:text-base leading-none">
              SewaCanggih <span className="text-[#80FF56]">P2P</span>
            </h1>
            <p className="text-[9px] text-gray-500 font-mono tracking-wider uppercase mt-0.5">
              High-Tech Equipment
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 md:space-x-4">
          
          {/* E-Wallet Balance Display */}
          <button
            onClick={() => setWalletOpen(true)}
            id="wallet-btn"
            className="flex items-center space-x-2 bg-white/5 hover:bg-[#7F56FF]/10 border border-white/10 hover:border-[#7F56FF]/40 px-3 py-1.5 rounded-full transition-all duration-300"
          >
            <Wallet className="h-3.5 w-3.5 text-[#80FF56]" />
            <div className="text-left leading-none">
              <span className="text-[8px] text-gray-400 font-mono uppercase block">Saldo</span>
              <span className="text-xs font-mono font-bold text-white">
                Rp {currentUser.balance.toLocaleString('id-ID')}
              </span>
            </div>
            <PlusCircle className="h-3.5 w-3.5 text-[#80FF56] ml-1" />
          </button>

          {/* Role Slider Toggle */}
          <div className="bg-black/40 p-1 rounded-full border border-white/10 flex items-center relative overflow-hidden h-9 w-[180px] md:w-[220px]">
            <motion.div
              layout
              className="absolute top-1 bottom-1 rounded-full bg-[#7F56FF] shadow-[0_0_10px_rgba(127,86,255,0.4)] z-0"
              style={{
                width: 'calc(50% - 4px)',
                left: activeRole === 'borrower' ? '4px' : 'calc(50% + 0px)',
              }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
            />
            <button
              onClick={() => activeRole !== 'borrower' && toggleRole()}
              id="role-toggle-borrower"
              className={`w-1/2 text-[11px] md:text-xs font-sans font-semibold tracking-wide text-center z-10 transition-colors duration-300 ${
                activeRole === 'borrower' ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              💼 Penyewa
            </button>
            <button
              onClick={() => activeRole !== 'lender' && toggleRole()}
              id="role-toggle-lender"
              className={`w-1/2 text-[11px] md:text-xs font-sans font-semibold tracking-wide text-center z-10 transition-colors duration-300 ${
                activeRole === 'lender' ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              🏠 Pemilik
            </button>
          </div>

          {/* Notification Button */}
          <div className="relative">
            <button
              onClick={() => {
                setNotifOpen(!notifOpen);
                markNotificationsAsRead();
              }}
              id="notif-btn"
              className={`relative h-9 w-9 flex items-center justify-center rounded-full bg-white/5 border transition-all ${
                unreadCount > 0 
                  ? 'border-[#7F56FF] text-white shadow-md shadow-[#7F56FF]/20 animate-pulse'
                  : 'border-white/10 text-gray-400 hover:text-white hover:border-[#7F56FF]/50'
              }`}
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center border border-[#1E1F22]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown Drawer */}
            <AnimatePresence>
              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-80 md:w-96 bg-[#1E1F22] border border-white/10 rounded-2xl shadow-2xl p-4 z-50 max-h-[500px] overflow-y-auto"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                      <h3 className="text-sm font-sans font-bold text-white flex items-center space-x-2">
                        <Bell className="h-4 w-4 text-[#7F56FF]" />
                        <span>Push Notifications</span>
                      </h3>
                      <span className="text-[10px] text-gray-400 font-mono bg-white/5 px-2 py-0.5 rounded-full border border-white/10">
                        {notifications.length} Total
                      </span>
                    </div>

                    <div className="space-y-2">
                      {notifications.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 text-xs">
                          Tidak ada notifikasi baru
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-3 rounded-xl border transition-colors ${
                              notif.isRead 
                                ? 'bg-white/5 border-white/5' 
                                : 'bg-[#7F56FF]/10 border-[#7F56FF]/30'
                            }`}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <span className="font-sans text-xs font-bold text-white">
                                {notif.title}
                              </span>
                              <span className="text-[8px] font-mono text-gray-400">
                                {new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-300 leading-relaxed font-sans">
                              {notif.body}
                            </p>
                            <div className="mt-2 flex items-center justify-between">
                              <span
                                className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                                  notif.type === 'success'
                                    ? 'bg-[#80FF56]/10 text-[#80FF56] border border-[#80FF56]/20'
                                    : notif.type === 'alert'
                                    ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                                    : notif.type === 'gps'
                                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                    : 'bg-white/10 text-gray-400'
                                }`}
                              >
                                {notif.type === 'gps' ? '🛰️ Realtime GPS' : notif.type}
                              </span>
                              {notif.bookingId && (
                                <span className="text-[8px] font-mono text-gray-500">
                                  ID: {notif.bookingId.substring(5, 12)}...
                                </span>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile Info Toggle */}
          <div className="flex items-center space-x-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-6 w-6 rounded-full border border-white/10 shadow"
            />
            <div className="hidden lg:block text-left leading-none">
              <span className="text-[11px] font-medium text-white block truncate max-w-[80px]">
                {currentUser.name}
              </span>
              <span className="text-[8px] text-gray-400 font-mono mt-0.5 flex items-center">
                {currentUser.isVerified ? (
                  <span className="text-[#80FF56] font-bold flex items-center bg-[#80FF56]/10 px-1 rounded-[4px] border border-[#80FF56]/20 text-[7px] uppercase tracking-wide">
                    Verified
                  </span>
                ) : (
                  <span className="text-yellow-500">Belum Verif</span>
                )}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Top Up Wallet Modal */}
      <AnimatePresence>
        {walletOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setWalletOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-[#1E1F22] border border-white/10 w-full max-w-md p-6 rounded-3xl shadow-2xl z-10"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <h3 className="text-lg font-sans font-bold text-white flex items-center space-x-2">
                  <Wallet className="h-5 w-5 text-[#80FF56]" />
                  <span>Top Up Saldo Digital</span>
                </h3>
                <button
                  onClick={() => setWalletOpen(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="bg-white/5 p-4 rounded-2xl border border-white/10 mb-5">
                <span className="text-[11px] text-gray-400 font-sans block mb-1">Saldo Saat Ini</span>
                <span className="text-2xl font-mono font-bold text-white">
                  Rp {currentUser.balance.toLocaleString('id-ID')}
                </span>
              </div>

              <form onSubmit={handleTopUp} className="space-y-4">
                <div>
                  <label className="text-xs font-sans font-semibold text-gray-300 block mb-2">
                    Jumlah Top Up (Rupiah)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-gray-500 text-sm">
                      Rp
                    </span>
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 1000000"
                      value={topUpAmount}
                      onChange={(e) => setTopUpAmount(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 hover:border-[#7F56FF]/40 focus:border-[#7F56FF] rounded-xl pl-12 pr-4 py-3 font-mono text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Preset Fast Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  {[250000, 500000, 1000000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTopUpAmount(preset.toString())}
                      className="bg-white/5 hover:bg-[#7F56FF]/20 border border-white/10 hover:border-[#7F56FF]/40 py-2 rounded-lg text-xs font-mono text-gray-300 hover:text-white transition-colors"
                    >
                      +Rp {preset.toLocaleString('id-ID')}
                    </button>
                  ))}
                </div>

                <div className="bg-[#80FF56]/5 border border-[#80FF56]/15 p-3 rounded-xl flex items-start space-x-2.5">
                  <Info className="h-4 w-4 text-[#80FF56] shrink-0 mt-0.5" />
                  <p className="text-[10px] text-gray-300 leading-normal">
                    Pembayaran disimulasikan secara digital menggunakan akun demo. Saldo dapat langsung digunakan untuk transaksi sewa fiktif.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white font-sans font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow-md shadow-[#7F56FF]/10 hover:shadow-green-500/15"
                >
                  Konfirmasi Pembayaran
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
