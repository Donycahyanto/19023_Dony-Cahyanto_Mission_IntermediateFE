import React from 'react';
import bgNewsletter from '../assets/images/hero-section.jpg'; // Ganti dengan asset background newsletter kamu jika ada

export default function Newsletter() {
  return (
    <>
      <section className="relative mt-24 mb-20 rounded-2xl overflow-hidden min-h-[350px] flex items-center justify-center text-center bg-black">
        {/* Background Image dengan Overlay */}
        <img
          src={bgNewsletter}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          alt="Newsletter Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70"></div>

        {/* Konten Utama */}
        <div className="relative z-10 p-8 text-center max-w-2xl">
          <p className="text-gray-300 tracking-widest font-medium uppercase text-sm">
            Newsletter
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-bold mt-2">
            Mau Belajar Lebih Banyak?
          </h2>
          <p className="text-gray-300 mt-4">
            Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran
            spesial dari program-program terbaik hariesok.id
          </p>

          {/* Form Input Email */}
          <div className="mt-8 flex flex-col sm:flex-row gap-0 max-w-md mx-auto overflow-hidden rounded-lg">
            <input
              type="email"
              placeholder="Masukkan Emailmu"
              className="flex-1 px-5 py-3 outline-none bg-white text-gray-900"
            />
            <button className="bg-[#ffbd3a] hover:bg-yellow-500 text-white font-bold px-6 py-3">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
