import React from 'react';
import logoSvg from '../assets/images/Logo.svg';
import profileSvg from '../assets/images/profile-picture-nav.svg';
import Button from '../components/Button';
import Header from '../components/Header';

export default function Login() {
  return (
    <>
      <Header />
      <main className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Masuk ke Akun</h2>
            <p className="text-gray-500 mt-2">
              Yuk, lanjutin belajarmu di video belajar.
            </p>
          </div>

          {/* Tag pembuka form dipindahkan ke dalam box agar rapi secara visual */}
          <form action="#" className="space-y-5">
            <div>
              {/* Menggunakan htmlFor sebagai pengganti 'for' */}
              <label
                className="block text-gray-700 text-sm font-medium mb-1.5"
                htmlFor="email"
              >
                Email<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="contoh: nama@gmail.com"
                required
              />
            </div>

            <div>
              {/* Menggunakan htmlFor sebagai pengganti 'for' */}
              <label
                className="block text-gray-700 text-sm font-medium mb-1.5"
                htmlFor="password"
              >
                Kata Sandi<span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Masukkan kata sandi"
                required
              />
            </div>

            <div className="flex justify-end">
              <a
                href="#"
                className="text-sm font-medium text-gray-500 hover:text-gray-900 transition"
              >
                Lupa kata sandi?
              </a>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition"
              >
                Masuk
              </button>
              <a
                href="#"
                className="w-full block text-center bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold py-3 px-4 rounded-lg transition"
              >
                Daftar
              </a>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
