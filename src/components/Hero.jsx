import React from 'react';
import heroImage from '../assets/images/hero-section.jpg';

export default function Hero() {
  return (
    <section className="relative my-6 mx-auto max-w-7xl rounded-2xl overflow-hidden min-h-[400px] flex items-center justify-center text-center bg-black">
      {/* Background Image dengan Overlay Gelap */}
      <img
        src={heroImage}
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        alt="Hero Background"
      />
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Konten Utama */}
      <div className="relative z-10 p-8 md:p-16 max-w-3xl flex flex-col items-center">
        <h1 className="text-white text-3xl md:text-4xl font-bold leading-tight">
          Revolusi Pembelajaran Online: Temukan Ilmu Baru melalui Platform Video
          Interaktif!
        </h1>
        <p className="text-gray-200 mt-4 text-sm md:text-base max-w-2xl font-light">
          Temukan ilmu baru yang menarik dan mendalam melalui koleksi video
          pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat
          berpartisipasi dalam latihan interaktif yang akan meningkatkan
          pemahaman Anda.
        </p>
        <button className="mt-6 bg-[#3ecf8e] hover:bg-[#32b97d] text-white font-medium py-2.5 px-6 rounded-lg text-sm transition duration-300">
          Temukan Video Course untuk Dipelajari!
        </button>
      </div>
    </section>
  );
}
