import React from 'react';
import Authenticated from '../layouts/Authenticated';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import Newsletter from '../components/Newsletter';

// Data dummy untuk beberapa card
const courseData = [
  {
    id: 1,
    title: 'Big 4 Auditor Financial Analyst',
    description:
      'Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terlengkap.',
    mentor: 'Jenna Ortega',
  },
  // {
  //   id: 2,
  //   title: 'Digital Marketing Mastery 2026',
  //   description:
  //     'Pelajari strategi SEO, Social Media Ads, dan Content Marketing langsung dari praktisi industri.',
  //   mentor: 'Budi Santoso',
  // },
  // {
  //   id: 3,
  //   title: 'UI/UX Design for Beginners',
  //   description:
  //     'Pahami dasar-dasar Design Thinking, Wireframing, hingga Prototyping menggunakan Figma.',
  //   mentor: 'Siti Rahmawati',
  // },
  // {
  //   id: 4,
  //   title: 'Fullstack Web Development with React & Node',
  //   description:
  //     'Kuasai pembuatan aplikasi web modern dari sisi Frontend hingga Backend secara end-to-end.',
  //   mentor: 'Alexander Pierce',
  // },
  // {
  //   id: 5,
  //   title: 'Data Science & Machine Learning Fundamentals',
  //   description:
  //     'Eksplorasi pengolahan data menggunakan Python, Pandas, dan algoritma Machine Learning populer.',
  //   mentor: 'Clara Oswald',
  // },
  // {
  //   id: 6,
  //   title: 'Product Management Essential Guide',
  //   description:
  //     'Langkah demi langkah membangun produk digital yang sukses dari riset pasar hingga rilis.',
  //   mentor: 'David Miller',
  // },
];

export default function Home() {
  return (
    <Authenticated>
      <Hero />

      {/* Section Koleksi Pembelajaran */}
      <section className="mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Judul */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Koleksi Video Pembelajaran Unggulan
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>

        {/* Menu Navigasi Kategori */}
        <div className="flex gap-8 mt-6 border-b border-gray-100 overflow-x-auto scrollbar-hide text-sm">
          <a
            href="#"
            className="pb-3 text-[#ff5c35] font-semibold border-b-2 border-[#ff5c35] whitespace-nowrap"
          >
            Semua Kelas
          </a>
          <a
            href="#"
            className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap"
          >
            Pemasaran
          </a>
          <a
            href="#"
            className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap"
          >
            Desain
          </a>
          <a
            href="#"
            className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap"
          >
            Pengembangan Diri
          </a>
          <a
            href="#"
            className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap"
          >
            Bisnis
          </a>
        </div>

        {/* Grid Looping CourseCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {courseData.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              description={course.description}
              mentor={course.mentor}
            />
          ))}
        </div>
      </section>

      <Newsletter />
    </Authenticated>
  );
}
