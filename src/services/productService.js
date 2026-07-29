import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const productService = {
  getAllProducts: async () => {
    try {
      const response = await axios.get(`${API_URL}/products`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  getProductsById: async (id) => {
    try {
      const response = await axios.get(`${API_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      return [];
    }
  },

  createProduct: async (productData) => {
    try {
      const response = await axios.post(`${API_URL}/products`, productData);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      return [];
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await axios.put(
        `${API_URL}/products/${id}`,
        productData
      );
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      return [];
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await axios.delete(`${API_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      return [];
    }
  },
};
