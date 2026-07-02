import { create } from 'zustand';
import api from '../api/config';

const useDesignStore = create((set, get) => ({
  designs: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,

  fetchDesigns: async (params = {}, reset = false) => {
    if (get().loading) return;

    set({ loading: true, error: null });
    if (reset) set({ designs: [], page: 1, hasMore: true });

    try {
      const response = await api.get('/designs', {
        params: { ...params, page: reset ? 1 : get().page, limit: 12 },
      });

      const newDesigns = response.data.data;
      set((state) => ({
        designs: reset ? newDesigns : [...state.designs, ...newDesigns],
        page: state.page + 1,
        hasMore: newDesigns.length === 12,
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Failed to fetch designs', loading: false });
    }
  },

  createDesign: async (designData) => {
    set({ loading: true, error: null });
    try {
      const token = localStorage.getItem('token');
      const response = await api.post('/designs', designData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set((state) => ({
        designs: [response.data.data, ...state.designs],
        loading: false,
      }));
      return true;
    } catch (error) {
      set({ error: 'Failed to create design', loading: false });
      return false;
    }
  },
}));

export default useDesignStore;
