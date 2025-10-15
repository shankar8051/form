// Schema/Store/store.jsx
import { create } from 'zustand';

// 👇 Zustand Store (JavaScript version)
export const useStore = create((set, get) => ({
  // INITIAL STATE
  formData: {},
  communication: '',
  loading: false,

  // 👇 API FETCH + LOADER
  fetchApiData: async (apiUrl) => {
    set({ loading: true, communication: '⌛ API लोड हुँदै...' });

    try {
      const response = await fetch(apiUrl);
      const data = await response.json();

      // 👇 Fill common fields automatically
      set({
        formData: {
          username: data.username || data.name || '',
          password: '123456', // Demo password
        },
        loading: false,
        communication: '✅ API सफल! Data भरियो!',
      });

      console.log('✅ API SUCCESS:', data);
    } catch (err) {
      set({
        loading: false,
        communication: '❌ API फेल! Manual भर्नुहोस्',
      });
      console.log('❌ API ERROR:', err);
    }
  },

  // 👇 AUTO SAVE while typing
  setFormData: (data) => {
    set({ formData: data });
    console.log('💾 Auto Saved:', data);
  },

  // 👇 SUBMIT + LOADER
  submitForm: async (data, submitUrl) => {
    set({ loading: true, communication: '💾 Submit हुँदै...' });

    try {
      const response = await fetch(submitUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        set({
          loading: false,
          communication: '✅ Submit Success! Data Saved!',
        });
        console.log('✅ SUBMIT SUCCESS:', data);
      } else {
        throw new Error('Submit Failed');
      }
    } catch (err) {
      set({
        loading: false,
        communication: '❌ Submit Failed!',
      });
      console.log('❌ SUBMIT ERROR:', err);
    }
  },
}));
