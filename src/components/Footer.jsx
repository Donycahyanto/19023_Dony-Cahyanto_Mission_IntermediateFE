import React from 'react';
import logo from '../assets/images/Logo.svg';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 w-full">
      {/* 
        Menggunakan grid-cols-5 agar kolom pertama (Logo & Alamat) bisa dibuat lebih lebar (col-span-2),
        sehingga link kategori dkk terdorong rapi dan pas ke sisi kanan.
      */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Kolom 1 (Lebih Lebar - col-span-2) */}
        <div className="md:col-span-2 pr-4 md:pr-12">
          <img src={logo} alt="Logo" className="h-8 mb-6" />
          <p className="text-gray-900 font-bold text-sm leading-relaxed">
            Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!
          </p>
          <p className="text-gray-600 text-xs mt-3 leading-relaxed">
            Jl. Usman Effendi No. 50 Lowokwaru, Malang
          </p>
          <p className="text-gray-600 text-xs mt-1">+62-877-7123-1234</p>
        </div>

        {/* Kolom 2: Kategori */}
        <div className="md:col-span-1">
          <h4 className="font-bold text-gray-900 mb-6 text-sm">Kategori</h4>
          <ul className="space-y-3 text-gray-500 text-xs font-medium">
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Digital & Teknologi
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Pemasaran
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Manajemen Bisnis
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Pengembangan Diri
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Desain
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 3: Perusahaan */}
        <div className="md:col-span-1">
          <h4 className="font-bold text-gray-900 mb-6 text-sm">Perusahaan</h4>
          <ul className="space-y-3 text-gray-500 text-xs font-medium">
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Tentang Kami
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Kebijakan Privasi
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Ketentuan Layanan
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Bantuan
              </a>
            </li>
          </ul>
        </div>

        {/* Kolom 4: Komunitas */}
        <div className="md:col-span-1">
          <h4 className="font-bold text-gray-900 mb-6 text-sm">Komunitas</h4>
          <ul className="space-y-3 text-gray-500 text-xs font-medium">
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Tips Sukses
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-[#ff5c35] transition">
                Blog
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bagian Bawah Footer (Copyright & Sosmed) */}
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-100 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-400 text-xs font-medium">
        <p>&copy;2023 Gerobak Sayur All Rights Reserved.</p>

        {/* Sosial Media */}
        <div className="flex items-center gap-3">
          {/* LinkedIn */}
          <a
            href="#"
            className="p-2 border border-gray-200 rounded-full hover:border-[#ff5c35] hover:text-[#ff5c35] transition text-gray-400 flex items-center justify-center w-8 h-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          {/* Facebook */}
          <a
            href="#"
            className="p-2 border border-gray-200 rounded-full hover:border-[#ff5c35] hover:text-[#ff5c35] transition text-gray-400 flex items-center justify-center w-8 h-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </a>
          {/* Instagram */}
          <a
            href="#"
            className="p-2 border border-gray-200 rounded-full hover:border-[#ff5c35] hover:text-[#ff5c35] transition text-gray-400 flex items-center justify-center w-8 h-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
          {/* Twitter */}
          <a
            href="#"
            className="p-2 border border-gray-200 rounded-full hover:border-[#ff5c35] hover:text-[#ff5c35] transition text-gray-400 flex items-center justify-center w-8 h-8"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
