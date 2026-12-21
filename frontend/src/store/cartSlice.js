import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'garden_cart';

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: readStorage()
  },
  reducers: {
    addToCart: (state, action) => {
      const { id, count = 1 } = action.payload;
      const found = state.items.find((el) => el.id === id);
      if (found) {
        found.count += count;
      } else {
        state.items.push({ ...action.payload, count });
      }
      writeStorage(state.items);
    },
    updateCount: (state, action) => {
      const { id, delta } = action.payload;
      const found = state.items.find((el) => el.id === id);
      if (found) {
        found.count = Math.max(1, found.count + delta);
        writeStorage(state.items);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((el) => el.id !== action.payload);
      writeStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
    }
  }
});

export const { addToCart, updateCount, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
