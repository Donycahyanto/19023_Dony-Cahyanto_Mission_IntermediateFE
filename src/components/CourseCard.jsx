import React from 'react';

export default function CourseCard({ title, description, mentor, image, avatar, price, rolementor }) {
  // Format harga dinamis (contoh: 391.49 -> Rp 391K atau Rp 391.000)
  const formatPrice = (rawPrice) => {
    if (!rawPrice) return 'Rp 0';
    const num = parseFloat(rawPrice);
    if (isNaN(num)) return `Rp ${rawPrice}`;
    
    // Jika harga dalam ribuan (misal: 300 -> Rp 300K, 391.49 -> Rp 391K)
    return `Rp ${Math.round(num)}K`;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-3 flex flex-col justify-between shadow-xs hover:shadow-md transition duration-200">
      {/* Thumbnail & Detail */}
      <div>
        <img
          src={image}
          className="w-full h-44 object-cover rounded-lg bg-gray-100"
          alt={title || 'Course Image'}
        />

        <div className="pt-4 px-1">
          <h3 className="font-bold text-base text-gray-900 leading-snug line-clamp-1">
            {title}
          </h3>
          <p className="text-gray-500 text-xs mt-1.5 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {/* Profil Mentor */}
          <div className="flex items-center gap-3 mt-4">
            <img
              src={avatar}
              className="h-9 w-9 rounded-lg object-cover bg-gray-100"
              alt={mentor || 'Mentor Avatar'}
            />
            <div>
              <p className="text-xs font-bold text-gray-800">{mentor || 'Tanpa Nama'}</p>
              <p className="text-[11px] text-gray-400">
                {rolementor || 'Mentor'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Rating & Harga Dinamis */}
      <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-50 px-1">
        <div className="flex items-center gap-1 text-xs">
          <span className="text-yellow-400 text-sm">★★★★★</span>
          <span className="text-gray-400 text-[11px]">3.5</span>
          <span className="text-gray-400 text-[11px]">(86)</span>
        </div>
        <span className="text-[#3ecf8e] font-bold text-base">
          {formatPrice(price)}
        </span>
      </div>
    </div>
  );
}