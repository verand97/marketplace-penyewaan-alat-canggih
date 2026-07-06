import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Calendar, RefreshCw, PlusCircle, ArrowUpRight, TrendingUp, DollarSign, CalendarDays, Activity, Trash2, Info, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OwnerDashboard: React.FC = () => {
  const {
    items,
    bookings,
    calendars,
    addListing,
    addCalendarSync,
    triggerCalendarSync,
    removeCalendarSync,
  } = useApp();

  const [addOpen, setAddOpen] = useState(false);
  const [syncOpen, setSyncOpen] = useState(false);

  // Form states for adding items
  const [itemName, setItemName] = useState('');
  const [itemCategory, setItemCategory] = useState<'proyektor' | 'vr_ar' | 'pembersih' | 'pertukangan' | 'lainnya'>('proyektor');
  const [itemDesc, setItemDesc] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [itemOriginalPrice, setItemOriginalPrice] = useState('');
  const [itemImage, setItemImage] = useState('');
  const [itemSpec1, setItemSpec1] = useState('');
  const [itemSpec2, setItemSpec2] = useState('');

  // Form states for calendar
  const [calPlatform, setCalPlatform] = useState<'Google Calendar' | 'iCal' | 'Outlook'>('Google Calendar');
  const [calUrl, setCalUrl] = useState('');

  // Simulated sync states
  const [syncingId, setSyncingId] = useState<string | null>(null);

  // Owner earnings aggregation
  const ownerItems = items.filter((item) => item.ownerId === 'user_lender');
  const totalEarnings = ownerItems.reduce((acc, curr) => acc + curr.earnings, 0);
  const avgUtilization = Math.round(ownerItems.reduce((acc, curr) => acc + curr.utilizationRate, 0) / (ownerItems.length || 1));
  const activeRentalsCount = bookings.filter((b) => b.status === 'active_rental' || b.status === 'delivery_gps').length;

  // Monthly income chart data (simulated for January - June 2026)
  const monthlyData = [
    { name: 'Jan', Pendapatan: 1200000 },
    { name: 'Feb', Pendapatan: 1850000 },
    { name: 'Mar', Pendapatan: 2100000 },
    { name: 'Apr', Pendapatan: 1600000 },
    { name: 'Mei', Pendapatan: 2900000 },
    { name: 'Jun', Pendapatan: totalEarnings }, // Dynamic current earnings
  ];

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !itemPrice || !itemOriginalPrice) return;

    // Default stock photos based on category if empty
    let finalImg = itemImage;
    if (!finalImg) {
      if (itemCategory === 'proyektor') finalImg = 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=600&q=80';
      else if (itemCategory === 'vr_ar') finalImg = 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80';
      else if (itemCategory === 'pembersih') finalImg = 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80';
      else if (itemCategory === 'pertukangan') finalImg = 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=600&q=80';
      else finalImg = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80';
    }

    const specsArray = [];
    if (itemSpec1) specsArray.push(itemSpec1);
    if (itemSpec2) specsArray.push(itemSpec2);
    if (specsArray.length === 0) specsArray.push('Kualitas premium terjamin.');

    addListing({
      name: itemName,
      category: itemCategory,
      categoryLabel: itemCategory === 'proyektor' ? 'Proyektor 4K' : itemCategory === 'vr_ar' ? 'VR & AR' : itemCategory === 'pembersih' ? 'Pembersih Sofa' : itemCategory === 'pertukangan' ? 'Pertukangan Modern' : 'Alat Canggih',
      description: itemDesc || 'Alat rumah tangga canggih siap pakai dengan asuransi aktif.',
      specs: specsArray,
      pricePerDay: parseInt(itemPrice),
      originalPrice: parseInt(itemOriginalPrice),
      image: finalImg,
      insuranceCoverage: parseInt(itemOriginalPrice),
      calendarSyncUrl: `https://calendar.google.com/calendar/ical/item_${Date.now()}_sync/public/basic.ics`
    });

    // Reset
    setItemName('');
    setItemCategory('proyektor');
    setItemDesc('');
    setItemPrice('');
    setItemOriginalPrice('');
    setItemImage('');
    setItemSpec1('');
    setItemSpec2('');
    setAddOpen(false);
  };

  const handleAddCalendar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calUrl) return;
    addCalendarSync(calPlatform, calUrl);
    setCalUrl('');
    setSyncOpen(false);
  };

  const handleSyncClick = (calId: string) => {
    setSyncingId(calId);
    setTimeout(() => {
      triggerCalendarSync(calId);
      setSyncingId(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Earnings Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-mono uppercase">Total Pendapatan</span>
            <p className="text-xl font-mono font-bold text-[#80FF56]">
              Rp {totalEarnings.toLocaleString('id-ID')}
            </p>
            <span className="text-[9px] text-gray-500 font-sans flex items-center">
              <TrendingUp className="h-3 w-3 mr-0.5 text-[#80FF56]" /> +12.4% dari bulan lalu
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-[#80FF56]/10 text-[#80FF56] flex items-center justify-center">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>

        {/* Avg Utilization */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-mono uppercase">Utilitas Inventaris</span>
            <p className="text-xl font-mono font-bold text-white">{avgUtilization}%</p>
            <span className="text-[9px] text-gray-500 font-sans flex items-center">
              Target komunitas P2P: 60%
            </span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-[#7F56FF]/10 text-[#7F56FF] flex items-center justify-center">
            <Activity className="h-5 w-5" />
          </div>
        </div>

        {/* Active Rentals */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-mono uppercase">Disewa Aktif</span>
            <p className="text-xl font-mono font-bold text-[#7F56FF]">{activeRentalsCount} Unit</p>
            <span className="text-[9px] text-gray-500 font-sans">Kurir sedang mengirim/aktif</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-[#7F56FF]/10 text-[#7F56FF] flex items-center justify-center">
            <CalendarDays className="h-5 w-5" />
          </div>
        </div>

        {/* Total Listings */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between shadow">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-mono uppercase">Total Inventaris Anda</span>
            <p className="text-xl font-mono font-bold text-white">{ownerItems.length} Alat</p>
            <span className="text-[9px] font-mono text-[#80FF56]">Proteksi Asuransi Aktif</span>
          </div>
          <div className="h-10 w-10 rounded-xl bg-[#80FF56]/10 text-[#80FF56] flex items-center justify-center">
            <PlusCircle className="h-5 w-5" />
          </div>
        </div>

      </div>

      {/* Main Grid: Revenue & Utilization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recharts Revenue Chart */}
        <div className="lg:col-span-7 bg-white/5 border border-white/10 p-5 md:p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-sans font-bold text-white uppercase tracking-tight">Tren Pendapatan Bulanan</h3>
              <p className="text-[10px] text-gray-400 font-mono">EARNINGS CHART (Rp)</p>
            </div>
            <span className="text-[10px] font-mono text-[#80FF56] bg-[#80FF56]/10 border border-[#80FF56]/20 px-2 py-0.5 rounded-full uppercase font-bold">
              Kuartal 1 & 2
            </span>
          </div>

          <div className="h-[230px] w-full text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" tickFormatter={(v) => `Rp${(v / 1000).toLocaleString('id-ID')}K`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1E1F22', border: '1px solid rgba(255,255,255,0.1)' }}
                  labelStyle={{ color: '#fff', fontFamily: 'sans-serif', fontWeight: 'bold' }}
                  itemStyle={{ color: '#80FF56' }}
                  formatter={(value) => [`Rp ${value.toLocaleString('id-ID')}`, 'Pendapatan']}
                />
                <Bar dataKey="Pendapatan" fill="#7F56FF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calendar Integration Platform */}
        <div className="lg:col-span-5 bg-white/5 border border-white/10 p-5 md:p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-sans font-bold text-white uppercase tracking-tight">Sinkronisasi Kalender</h3>
                <p className="text-[10px] text-gray-400 font-mono">MULTI-PLATFORM CALENDAR SYNC</p>
              </div>
              <button
                onClick={() => setSyncOpen(true)}
                className="text-[11px] font-mono font-bold text-[#80FF56] border border-[#80FF56]/30 hover:bg-[#80FF56]/10 px-2.5 py-1 rounded-md transition-all uppercase"
              >
                + Tambah Kalender
              </button>
            </div>

            {/* List of active integrated calendars */}
            <div className="space-y-3">
              {calendars.map((cal) => (
                <div key={cal.id} className="bg-white/5 border border-white/10 p-3.5 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-8 w-8 bg-[#7F56FF]/10 text-[#7F56FF] rounded-lg flex items-center justify-center shrink-0">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{cal.platform}</p>
                      <p className="text-[8px] text-gray-500 font-mono truncate max-w-[150px]">{cal.syncUrl}</p>
                      <p className="text-[8px] text-gray-400 font-sans mt-0.5">
                        Terakhir sinkron: {new Date(cal.lastSynced).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleSyncClick(cal.id)}
                      disabled={syncingId === cal.id}
                      className="p-1.5 hover:bg-[#7F56FF]/10 text-[#80FF56] hover:text-white rounded-lg transition-colors border border-white/10"
                      title="Sinkronkan jadwal sekarang"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${syncingId === cal.id ? 'animate-spin' : ''}`} />
                    </button>
                    <button
                      onClick={() => removeCalendarSync(cal.id)}
                      className="p-1.5 hover:bg-red-500/10 text-red-400 rounded-lg transition-colors border border-white/10"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#7F56FF]/5 border border-[#7F56FF]/15 p-3 rounded-xl flex items-start space-x-2.5 mt-3">
            <Info className="h-4 w-4 text-[#7F56FF] shrink-0 mt-0.5" />
            <p className="text-[9px] text-gray-300 leading-normal">
              Sinkronisasi kalender mendukung format <strong>iCal/ICS CalDav</strong>. Platform akan memperbarui ketersediaan sewa otomatis di platform Airbnb, Google Calendar, dan Outlook setiap 5 menit.
            </p>
          </div>
        </div>

      </div>

      {/* Inventory & Performance list */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-sans font-bold text-white uppercase tracking-tight">Performa Inventaris Barang</h3>
            <p className="text-[10px] text-gray-400 font-mono">DETAILED INVENTORY SUMMARY</p>
          </div>
          <button
            onClick={() => setAddOpen(true)}
            id="register-item-btn"
            className="bg-gradient-to-r from-[#7F56FF] to-indigo-600 hover:from-[#80FF56] hover:to-green-500 hover:text-[#1E1F22] text-white py-2 px-4 rounded-xl text-xs font-sans font-bold flex items-center space-x-2 transition-all duration-300 shadow shadow-[#7F56FF]/10"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>Daftarkan Alat Baru</span>
          </button>
        </div>

        {/* Table/List */}
        <div className="overflow-x-auto border border-white/10 rounded-2xl bg-white/5">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 font-mono text-gray-400">
                <th className="p-4">Alat Canggih</th>
                <th className="p-4">Kategori</th>
                <th className="p-4 text-center">Tingkat Utilitas</th>
                <th className="p-4 text-right">Pendapatan Kotor</th>
                <th className="p-4 text-center">Status Sewa</th>
              </tr>
            </thead>
            <tbody>
              {ownerItems.map((item) => (
                <tr key={item.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-10 w-10 rounded-xl object-cover bg-black/40"
                      />
                      <div>
                        <p className="font-bold text-white">{item.name}</p>
                        <p className="text-[9px] text-gray-500 font-mono">ID: {item.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-300 font-mono uppercase tracking-wide text-[10px]">{item.categoryLabel}</td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-16 bg-black/40 h-1.5 rounded-full overflow-hidden border border-white/10">
                        <div
                          className={`h-full rounded-full ${
                            item.utilizationRate > 70
                              ? 'bg-[#80FF56]'
                              : item.utilizationRate > 40
                              ? 'bg-[#7F56FF]'
                              : 'bg-yellow-500'
                          }`}
                          style={{ width: `${item.utilizationRate}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-white">{item.utilizationRate}%</span>
                    </div>
                  </td>
                  <td className="p-4 text-right font-mono font-bold text-[#80FF56]">
                    Rp {item.earnings.toLocaleString('id-ID')}
                  </td>
                  <td className="p-4 text-center">
                    <span
                      className={`text-[9px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        item.status === 'available'
                          ? 'bg-[#80FF56]/10 text-[#80FF56] border border-[#80FF56]/20'
                          : item.status === 'rented'
                          ? 'bg-[#7F56FF]/10 text-[#7F56FF] border border-[#7F56FF]/20'
                          : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                      }`}
                    >
                      {item.status === 'available' ? 'Tersedia' : 'Sedang Sewa'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Listing Modal */}
      <AnimatePresence>
        {addOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setAddOpen(false)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1E1F22] border border-white/10 w-full max-w-xl p-6 md:p-8 rounded-3xl shadow-2xl z-10 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-base font-sans font-bold text-white flex items-center space-x-2">
                  <PlusCircle className="h-5 w-5 text-[#80FF56]" />
                  <span>Daftarkan Alat Canggih Rumah Tangga</span>
                </h3>
                <button onClick={() => setAddOpen(false)} className="text-gray-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleAddItem} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-300 block mb-1">Nama Alat</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Epson LS12000 4K Laser"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF]"
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 block mb-1">Kategori Alat</label>
                    <select
                      value={itemCategory}
                      onChange={(e: any) => setItemCategory(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF]"
                    >
                      <option value="proyektor">Proyektor 4K</option>
                      <option value="vr_ar">VR & AR</option>
                      <option value="pembersih">Pembersih Karpet/Sofa</option>
                      <option value="pertukangan">Pertukangan Modern</option>
                      <option value="lainnya">Lainnya / Kamera & Drone</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 block mb-1">Deskripsi & Cara Pakai Singkat</label>
                  <textarea
                    rows={3}
                    placeholder="Tuliskan spesifikasi umum and petunjuk pakai singkat..."
                    value={itemDesc}
                    onChange={(e) => setItemDesc(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-300 block mb-1">Harga Sewa Per Hari (Rupiah)</label>
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 150000"
                      value={itemPrice}
                      onChange={(e) => setItemPrice(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF] font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 block mb-1">Harga Beli Retail / Nilai Asuransi (Rupiah)</label>
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 16500000"
                      value={itemOriginalPrice}
                      onChange={(e) => setItemOriginalPrice(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF] font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-300 block mb-1">Spesifikasi Unggulan 1</label>
                    <input
                      type="text"
                      placeholder="Contoh: Resolusi 4K native"
                      value={itemSpec1}
                      onChange={(e) => setItemSpec1(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF]"
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 block mb-1">Spesifikasi Unggulan 2</label>
                    <input
                      type="text"
                      placeholder="Contoh: Android TV Terintegrasi"
                      value={itemSpec2}
                      onChange={(e) => setItemSpec2(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 block mb-1">URL Foto Alat (Opsional, disediakan default jika kosong)</label>
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    value={itemImage}
                    onChange={(e) => setItemImage(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF] font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#80FF56] hover:bg-green-400 text-[#1E1F22] py-3 rounded-xl font-sans font-bold text-xs transition-colors"
                >
                  Publish Alat ke Komunitas
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sync Calendar Modal */}
      <AnimatePresence>
        {syncOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSyncOpen(false)} />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#1E1F22] border border-white/10 w-full max-w-md p-6 rounded-3xl shadow-2xl z-10 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-sm font-sans font-bold text-white flex items-center space-x-2">
                  <Calendar className="h-4.5 w-4.5 text-[#7F56FF]" />
                  <span>Integrasikan Kalender Pihak Ketiga</span>
                </h3>
                <button onClick={() => setSyncOpen(false)} className="text-gray-400 hover:text-white">✕</button>
              </div>

              <form onSubmit={handleAddCalendar} className="space-y-4 text-xs font-sans">
                <div>
                  <label className="text-gray-300 block mb-1">Platform Kalender</label>
                  <select
                    value={calPlatform}
                    onChange={(e: any) => setCalPlatform(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF]"
                  >
                    <option value="Google Calendar">Google Calendar</option>
                    <option value="iCal">Apple iCal (iCloud)</option>
                    <option value="Outlook">Microsoft Outlook</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-300 block mb-1">iCal / ICS Feed URL</label>
                  <input
                    type="url"
                    required
                    placeholder="https://calendar.google.com/calendar/ical/..."
                    value={calUrl}
                    onChange={(e) => setCalUrl(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#7F56FF] font-mono text-[11px]"
                  />
                  <p className="text-[10px] text-gray-500 mt-1 leading-normal">
                    Format link harus berakhiran .ics atau berisi feed CalDav resmi platform kalender Anda agar dapat di-sinkronisasi dua arah secara otomatis.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white py-2.5 rounded-xl font-sans font-bold transition-all duration-300 text-xs"
                >
                  Aktifkan Sinkronisasi Otomatis
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
