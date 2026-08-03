import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCourses, addCourse, updateCourse, deleteCourse } from '../store/redux/courseSlice';
import Header from '../components/Header';
import { productService } from '../services/productService';

const Admin = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.courses.list);

  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    price: '',
    mentor: '',
    rolementor: '',
    photos: '',
    avatar: '',
    description: '',
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      dispatch(setCourses(data));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setCurrentProduct(null);
    setFormData({
      title: '',
      subtitle: '',
      price: '',
      mentor: '',
      rolementor: '',
      photos: '',
      avatar: '',
      description: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setCurrentProduct(product);
    setFormData({
      title: product.title || product.name || '',
      subtitle: product.subtitle || '',
      price: product.price || '',
      mentor: product.mentor || '',
      rolementor: product.rolementor || '',
      photos: product.photos || product.image || '',
      avatar: product.avatar || '',
      description: product.description || '',
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (currentProduct) {
        const updated = await productService.updateProduct(currentProduct.id, formData);
        dispatch(updateCourse(updated));
        alert('Produk berhasil diperbaharui');
      } else {
        const created = await productService.createProduct(formData);
        dispatch(addCourse(created));
        alert('Produk berhasil ditambahkan');
      }
      handleCloseModal();
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Gagal menyimpan data kursus.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus kursus ini?')) {
      try {
        await productService.deleteProduct(id);
        dispatch(deleteCourse(id));
        alert('Produk berhasil dihapus');
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans relative">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Kelola Kursus</h1>
            <p className="text-gray-400 text-sm mt-1">
              Manajemen konten kursus Anda di sini.
            </p>
          </div>

          <button
            onClick={handleOpenAddModal}
            className="bg-[#3ECF8E] hover:bg-[#34b87d] text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <span className="text-xl font-normal">+</span>
            <span>Tambah Kursus</span>
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-xs border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-sm font-semibold text-gray-700">
                  <th className="py-4 px-6 w-5/12">Kursus</th>
                  <th className="py-4 px-6 w-3/12">Mentor</th>
                  <th className="py-4 px-6 w-2/12">Harga</th>
                  <th className="py-4 px-6 w-2/12 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {products && products.length > 0 ? (
                  products.map((product) => {
                    const title =
                      product.title ||
                      product.tittle ||
                      product.name ||
                      'Untitled Course';
                    const subtitle =
                      product.subtitle ||
                      product.subtittle ||
                      product.description ||
                      '';
                    const photo =
                      product.photos ||
                      product.image ||
                      'https://via.placeholder.com/80';
                    const avatar =
                      product.avatar ||
                      product.mentorAvatar ||
                      'https://via.placeholder.com/32';

                    return (
                      <tr
                        key={product.id}
                        className="hover:bg-gray-50/50 transition"
                      >
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <img
                              src={photo}
                              alt={title}
                              className="w-16 h-12 object-cover rounded-lg bg-gray-100 shrink-0"
                            />
                            <div className="max-w-xs sm:max-w-sm">
                              <h3 className="font-bold text-gray-900 leading-snug truncate">
                                {title}
                              </h3>
                              {subtitle && (
                                <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                                  {subtitle}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={avatar}
                              alt={product.mentor || 'Mentor'}
                              className="w-7 h-7 rounded-full object-cover bg-gray-200"
                            />
                            <span className="font-medium text-gray-700 truncate">
                              {product.mentor || 'Tanpa Mentor'}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-6 font-bold text-gray-900">
                          {product.price}
                        </td>

                        <td className="py-4 px-6 text-right font-medium">
                          <button
                            onClick={() => handleOpenEditModal(product)}
                            className="text-blue-500 hover:text-blue-700 mr-3 transition cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="text-red-500 hover:text-red-700 transition cursor-pointer"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-gray-400">
                      {loading ? 'Memuat data...' : 'Belum ada data kursus.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            onClick={handleCloseModal}
          ></div>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0">
              <h2 className="text-xl font-bold text-gray-900">
                {currentProduct ? 'Edit Kursus' : 'Tambah Kursus Baru'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 text-2xl font-normal cursor-pointer"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-8 overflow-y-auto space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    Judul Kursus
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Contoh: Belajar React Modern"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={handleChange}
                    placeholder="Deskripsi singkat"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    Harga (Angka)
                  </label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Contoh: 150000"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    Nama Mentor
                  </label>
                  <input
                    type="text"
                    name="mentor"
                    value={formData.mentor}
                    onChange={handleChange}
                    placeholder="Nama lengkap mentor"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    Role Mentor
                  </label>
                  <input
                    type="text"
                    name="rolementor"
                    value={formData.rolementor}
                    onChange={handleChange}
                    placeholder="Contoh: Senior Frontend Developer"
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 block">
                    URL Gambar Kursus
                  </label>
                  <input
                    type="text"
                    name="photos"
                    value={formData.photos}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 block">
                  URL Avatar Mentor
                </label>
                <input
                  type="text"
                  name="avatar"
                  value={formData.avatar}
                  onChange={handleChange}
                  placeholder="https://..."
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 block">
                  Deskripsi Lengkap
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Penjelasan detail kursus"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#3ECF8E] resize-none"
                />
              </div>

              <div className="flex gap-4 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-3 bg-[#3ECF8E] hover:bg-[#34b87d] text-white text-sm font-semibold rounded-xl transition shadow-xs cursor-pointer"
                >
                  {currentProduct ? 'Simpan Perubahan' : 'Tambah Kursus'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;