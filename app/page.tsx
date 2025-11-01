// app/page.tsx
'use client' // Wajib untuk animasi dan interaktivitas!

import { motion } from 'framer-motion'
import { FiArrowRight, FiCloud, FiDatabase, FiLock } from 'react-icons/fi'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* Konten Utama */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} // Posisi awal (transparan, 20px ke bawah)
        animate={{ opacity: 1, y: 0 }}  // Posisi akhir (terlihat, di posisi 0)
        transition={{ duration: 0.8, ease: "easeInOut" }} // Durasi dan tipe transisi
        className="text-center"
      >
        <h1 className="text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 pb-4">
          XYCLOUD
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mt-4">
          Platform cloud modern Anda yang aman, cepat, dan penuh fitur canggih.
        </p>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(147, 51, 234, 0.5)" }} // Animasi saat di-hover
          whileTap={{ scale: 0.95 }} // Animasi saat diklik
          className="mt-10 px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center mx-auto"
        >
          Mulai Sekarang <FiArrowRight className="ml-2" />
        </motion.button>
      </motion.div>

      {/* Grid Fitur dengan Animasi Transisi "Stagger" */}
      <motion.div
        className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20 text-center"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.2 // Memberi jeda animasi antar anak elemen
            }
          }
        }}
      >
        {/* Fitur 1 */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <FiLock size={40} className="mx-auto text-purple-400" />
          <h3 className="text-2xl font-semibold mt-4">Keamanan Penuh</h3>
          <p className="text-gray-400 mt-2">Enkripsi end-to-end untuk semua data Anda.</p>
        </motion.div>

        {/* Fitur 2 */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <FiCloud size={40} className="mx-auto text-blue-400" />
          <h3 className="text-2xl font-semibold mt-4">Penyimpanan Skalabel</h3>
          <p className="text-gray-400 mt-2">Mulai dari 1GB hingga Petabyte tanpa batas.</p>
        </motion.div>

        {/* Fitur 3 */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="bg-gray-800 p-6 rounded-xl border border-gray-700"
        >
          <FiDatabase size={40} className="mx-auto text-green-400" />
          <h3 className="text-2xl font-semibold mt-4">Database Realtime</h3>
          <p className="text-gray-400 mt-2">Didukung oleh Supabase untuk data live.</p>
        </motion.div>
      </motion.div>
    </div>
  );
}