import React from 'react';
import CardImg from '../assets/images/card-desktop-1.svg';
import Avatar from '../assets/images/avatar-mobile-1.svg';

export default function CourseCard({ title, description, mentor }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition duration-200">
      {/* Thumbnail Image */}
      <div>
        <img
          src={CardImg}
          className="w-full h-44 object-cover rounded-lg"
          alt={title}
        />

        {/* Detail Konten */}
        <div className="pt-4 px-1">
          <h3 className="font-bold text-base text-gray-900 leading-snug">
            {title}
          </h3>
          <p className="text-gray-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Profil Mentor */}
          <div className="flex items-center gap-3 mt-4">
            <img
              src={Avatar}
              className="h-9 w-9 rounded-lg object-cover"
              alt={mentor}
            />
            <div>
              <p className="text-xs font-bold text-gray-800">{mentor}</p>
              {/* Properti lain ditempel/hardcoded pada JSX */}
              <p className="text-[11px] text-gray-400">
                Senior Accountant di Gojek
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian Rating & Harga (Hardcoded) */}
      <div className="flex justify-between items-center mt-5 pt-3 border-t border-gray-50 px-1">
        <div className="flex items-center gap-1 text-xs">
          <span className="text-yellow-400 text-sm">★★★★★</span>
          <span className="text-gray-400 text-[11px]">3.5</span>
          <span className="text-gray-400 text-[11px]">(86)</span>
        </div>
        <span className="text-[#3ecf8e] font-bold text-base">Rp 300K</span>
      </div>
    </div>
  );
}
