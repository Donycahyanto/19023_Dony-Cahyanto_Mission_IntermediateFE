import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCourses } from '../store/redux/courseSlice';
import Authenticated from '../layouts/Authenticated';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import Newsletter from '../components/Newsletter';
import { productService } from '../services/productService';

export default function Home() {
  const dispatch = useDispatch();
  const courseData = useSelector((state) => state.courses.list);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await productService.getAllProducts();
        dispatch(setCourses(products));
      } catch (error) {
        console.error('Error fetching course data:', error);
      }
    };
    fetchProducts();
  }, [dispatch]);

  return (
    <Authenticated>
      <Hero />

      {/* Section Koleksi Pembelajaran */}
      <section className="mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Koleksi Video Pembelajaran Unggulan
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>

        {/* Menu Navigasi Kategori */}
        <div className="flex gap-8 mt-6 border-b border-gray-100 overflow-x-auto scrollbar-hide text-sm">
          <a href="#" className="pb-3 text-[#ff5c35] font-semibold border-b-2 border-[#ff5c35] whitespace-nowrap">
            Semua Kelas
          </a>
          <a href="#" className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap">
            Pemasaran
          </a>
          <a href="#" className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap">
            Desain
          </a>
          <a href="#" className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap">
            Pengembangan Diri
          </a>
          <a href="#" className="pb-3 text-gray-400 hover:text-gray-900 transition whitespace-nowrap">
            Bisnis
          </a>
        </div>

        {/* Grid Looping CourseCard dari Redux State */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {courseData.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              description={course.description}
              mentor={course.mentor}
              image={course.photos}
              avatar={course.avatar}
              price={course.price}
              rolementor={course.rolementor}
            />
          ))}
        </div>
      </section>

      <Newsletter />
    </Authenticated>
  );
}