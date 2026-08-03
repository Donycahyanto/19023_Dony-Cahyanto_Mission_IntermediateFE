import React from 'react';
import { Link } from 'react-router-dom';
import logoSvg from '../assets/images/Logo.svg';
import profileSvg from '../assets/images/profile-picture-nav.svg';

export default function Header() {
  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/">
            <img src={logoSvg} alt="Logo" className="h-8 w-auto cursor-pointer" />
          </Link>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-gray-600 font-medium hover:text-black transition"
            >
              Kategori
            </a>
            <img
              id="avatar"
              src={profileSvg}
              alt="User"
              className="h-10 w-10 rounded-md cursor-pointer object-cover"
            />
          </div>
        </div>
      </header>
    </>
  );
}
