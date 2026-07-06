import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, UserCheck, CreditCard, Scan, RefreshCw, AlertCircle, FileText, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VerificationModalProps {
  onClose: () => void;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({ onClose }) => {
  const { verifyIdentity } = useApp();
  const [step, setStep] = useState<'intro' | 'ktp' | 'face' | 'scanning' | 'success'>('intro');
  const [ktpUploaded, setKtpUploaded] = useState(false);
  const [ktpFileName, setKtpFileName] = useState('');
  
  // OCR & Face matching results simulation
  const [ocrName, setOcrName] = useState('ANDI SAPUTRA');
  const [ocrNik, setOcrNik] = useState('3174092104950002');
  const [matchingProgress, setMatchingProgress] = useState(0);

  useEffect(() => {
    if (step === 'scanning') {
      const interval = setInterval(() => {
        setMatchingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              verifyIdentity(ocrNik, 'FACE_MATCH_98.7%');
              setStep('success');
            }, 600);
            return 100;
          }
          return prev + 4;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleKtpUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setKtpFileName(file.name);
      setKtpUploaded(true);
      setTimeout(() => {
        setStep('face');
      }, 1200);
    }
  };

  const triggerMockKtp = () => {
    setKtpFileName('ktp_andi_saputra.png');
    setKtpUploaded(true);
    setTimeout(() => {
      setStep('face');
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Verification Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="bg-[#1E1F22] border border-[#7F56FF]/40 w-full max-w-lg p-6 md:p-8 rounded-3xl shadow-2xl z-10 text-center relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {/* STEP 1: INTRO */}
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-5 py-4"
            >
              <div className="h-14 w-14 rounded-2xl bg-[#7F56FF]/10 border border-[#7F56FF]/35 flex items-center justify-center mx-auto text-[#7F56FF]">
                <Scan className="h-7 w-7 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-sans font-bold text-white">Sistem Verifikasi AI SecureRent</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Untuk melindungi transaksi peer-to-peer dan mengaktifkan <strong>Asuransi Barang AXA senilai hingga Rp 180 Juta</strong>, kami memerlukan verifikasi data KTP & Wajah Anda secara real-time.
                </p>
              </div>

              {/* Trust Points */}
              <div className="bg-black/20 p-4 rounded-2xl border border-gray-800 text-left space-y-3">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="h-4 w-4 text-[#80FF56] shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-300">
                    <strong className="text-white">Keamanan Terjamin:</strong> Data KTP dienkripsi AES-256 dan hanya digunakan untuk validasi asuransi.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <UserCheck className="h-4 w-4 text-[#80FF56] shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-300">
                    <strong className="text-white">Instant AI Verification:</strong> Proses pencocokan biometrik berlangsung kurang dari 1 menit.
                  </p>
                </div>
              </div>

              <button
                onClick={() => setStep('ktp')}
                className="w-full bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white font-sans font-bold py-3 rounded-xl transition-all duration-300"
              >
                Mulai Verifikasi Sekarang
              </button>
            </motion.div>
          )}

          {/* STEP 2: KTP UPLOAD */}
          {step === 'ktp' && (
            <motion.div
              key="ktp"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-5 py-4"
            >
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h4 className="text-sm font-sans font-bold text-white flex items-center space-x-2">
                  <CreditCard className="h-4 w-4 text-[#7F56FF]" />
                  <span>Langkah 1: Unggah Foto KTP</span>
                </h4>
                <span className="text-[10px] text-gray-400 font-mono">1 dari 3</span>
              </div>

              {/* Upload Box */}
              <div className="border-2 border-dashed border-gray-800 hover:border-[#7F56FF]/60 rounded-2xl p-6 transition-all relative group bg-black/10">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleKtpUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                {ktpUploaded ? (
                  <div className="space-y-2 py-4 text-center">
                    <div className="h-10 w-10 bg-[#80FF56]/10 text-[#80FF56] rounded-full flex items-center justify-center mx-auto text-sm">
                      ✓
                    </div>
                    <p className="text-white text-xs font-semibold">{ktpFileName}</p>
                    <p className="text-gray-400 text-[10px] animate-pulse">Memproses karakter (OCR)...</p>
                  </div>
                ) : (
                  <div className="space-y-3 py-4 text-center">
                    <FileText className="h-8 w-8 text-gray-600 mx-auto group-hover:text-[#7F56FF] transition-colors" />
                    <div>
                      <p className="text-white text-xs font-semibold">Tarik & lepas foto KTP di sini</p>
                      <p className="text-gray-500 text-[10px] mt-1">atau klik untuk menelusuri file dari perangkat</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Demo Assist */}
              <div className="bg-[#7F56FF]/5 border border-[#7F56FF]/15 p-3.5 rounded-xl text-left">
                <div className="flex items-start space-x-2">
                  <AlertCircle className="h-3.5 w-3.5 text-[#7F56FF] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] font-sans font-bold text-white">Butuh bantuan demo?</p>
                    <p className="text-[10px] text-gray-300 mt-0.5">
                      Klik tombol di bawah ini jika Anda ingin mengunggah dokumen demo otomatis secara instan.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={triggerMockKtp}
                  className="mt-2.5 text-[9px] font-mono text-[#80FF56] border border-[#80FF56]/30 hover:bg-[#80FF56]/10 px-2.5 py-1 rounded-md transition-all uppercase font-bold"
                >
                  ⚡ Gunakan Dokumen Demo (KTP Andi)
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: SELFIE LIVENESS */}
          {step === 'face' && (
            <motion.div
              key="face"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-5 py-4"
            >
              <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                <h4 className="text-sm font-sans font-bold text-white flex items-center space-x-2">
                  <Camera className="h-4 w-4 text-[#7F56FF]" />
                  <span>Langkah 2: Pemindaian Biometrik Wajah</span>
                </h4>
                <span className="text-[10px] text-gray-400 font-mono">2 dari 3</span>
              </div>

              {/* Selfie scanning frame */}
              <div className="relative h-48 w-48 mx-auto rounded-full border-4 border-[#7F56FF] overflow-hidden bg-black/40 shadow-xl flex items-center justify-center">
                {/* Simulated Webcam */}
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"
                  alt="Webcam placeholder"
                  className="w-full h-full object-cover filter opacity-80"
                />
                
                {/* Holographic face anchors */}
                <div className="absolute inset-0 border border-[#80FF56]/30 rounded-full animate-pulse" />
                <div className="absolute top-1/4 left-1/4 right-1/4 bottom-1/4 border-2 border-dashed border-[#80FF56]/40 rounded-full" />
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#80FF56] shadow shadow-[#80FF56] animate-bounce" />

                {/* Tracking Landmark Dots */}
                <div className="absolute top-[48%] left-[30%] h-1.5 w-1.5 bg-[#80FF56] rounded-full shadow" />
                <div className="absolute top-[48%] right-[30%] h-1.5 w-1.5 bg-[#80FF56] rounded-full shadow" />
                <div className="absolute top-[60%] left-[48%] h-1.5 w-1.5 bg-[#80FF56] rounded-full shadow" />
                <div className="absolute bottom-[25%] left-[42%] h-1.5 w-4 border-b border-dashed border-[#80FF56]" />
              </div>

              <p className="text-xs text-gray-400">
                Posisikan wajah Anda tepat di dalam lingkaran merah dan pastikan pencahayaan ruangan cukup terang.
              </p>

              <button
                onClick={() => setStep('scanning')}
                className="w-full bg-[#7F56FF] hover:bg-[#80FF56] hover:text-[#1E1F22] text-white font-sans font-bold py-3 rounded-xl transition-all duration-300"
              >
                Ambil Foto & Lacak Landmark Wajah
              </button>
            </motion.div>
          )}

          {/* STEP 4: SCANNING PIPELINE */}
          {step === 'scanning' && (
            <motion.div
              key="scanning"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 py-8"
            >
              <div className="relative h-16 w-16 mx-auto">
                <RefreshCw className="h-16 w-16 text-[#7F56FF] animate-spin" />
                <Scan className="h-6 w-6 text-[#80FF56] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-sans font-bold text-white">Sistem AI Membandingkan Wajah...</h4>
                <p className="text-[10px] font-mono text-gray-500">
                  Mencocokkan KTP: NIK {ocrNik.substring(0,6)}******** dengan Selfie Biometrik...
                </p>
              </div>

              {/* Progress bar */}
              <div className="w-full max-w-xs mx-auto bg-black/40 h-2.5 rounded-full overflow-hidden border border-gray-800">
                <motion.div
                  className="bg-[#80FF56] h-full"
                  style={{ width: `${matchingProgress}%` }}
                />
              </div>
              <span className="text-xs font-mono font-bold text-[#80FF56]">{matchingProgress}% Cocok</span>
            </motion.div>
          )}

          {/* STEP 5: SUCCESS BADGE */}
          {step === 'success' && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5 py-4 text-center"
            >
              <div className="h-14 w-14 bg-[#80FF56]/10 border border-[#80FF56]/40 text-[#80FF56] rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                ✓
              </div>
              <div>
                <h3 className="text-lg font-sans font-bold text-white">Verifikasi 100% Berhasil!</h3>
                <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                  Identitas Anda telah tervalidasi secara hukum. Sistem telah menerbitkan kode proteksi asuransi di bawah ini untuk semua sewaan Anda:
                </p>
              </div>

              {/* Certificate code representation */}
              <div className="bg-black/30 border border-gray-800 p-4 rounded-2xl font-mono text-xs text-left space-y-1.5 max-w-xs mx-auto">
                <p className="text-white font-bold border-b border-gray-800 pb-1 flex justify-between">
                  <span>SECURE-RENT BADGE</span>
                  <span className="text-[#80FF56]">ACTIVE</span>
                </p>
                <p>Nama: <span className="text-white">{ocrName}</span></p>
                <p>NIK: <span className="text-white">{ocrNik}</span></p>
                <p>No Sertifikat: <span className="text-[#7F56FF]">INS-TRX-8242-P2P</span></p>
              </div>

              <button
                onClick={onClose}
                className="w-full bg-[#80FF56] text-[#1E1F22] font-sans font-bold py-3 rounded-xl transition-all hover:bg-green-400"
              >
                Kembali ke Marketplace
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
