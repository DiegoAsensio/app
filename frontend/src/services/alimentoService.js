import api from './api';

export const alimentoService = {
  async getAll() {
    try {
      const response = await api.get('/alimentos');
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error al obtener alimentos' };
    }
  },

  async getById(id) {
    try {
      const response = await api.get(`/alimentos/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error al obtener alimento' };
    }
  },

  async create(alimentoData) {
    try {
      const response = await api.post('/alimentos', alimentoData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error al crear alimento' };
    }
  },

  async update(id, alimentoData) {
    try {
      const response = await api.put(`/alimentos/${id}`, alimentoData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error al actualizar alimento' };
    }
  },

  async delete(id) {
    try {
      const response = await api.delete(`/alimentos/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error al eliminar alimento' };
    }
  },

  async search(nombre) {
    try {
      const response = await api.get(`/alimentos/search?nombre=${nombre}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error en la búsqueda' };
    }
  },

  async filter(filters) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await api.get(`/alimentos/filter?${queryParams}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Error al filtrar alimentos' };
    }
  }
};