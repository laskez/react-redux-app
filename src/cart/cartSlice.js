import { createSlice } from '@reduxjs/toolkit';

const defaultState = [
  { id: 1, title: 'Велосипед', count: 5 },
  { id: 2, title: 'Самокат', count: 4 },
  { id: 3, title: 'Гантели', count: 7 },
  { id: 4, title: 'Ракетки', count: 1 },
];

const cartSlice = createSlice({
  name: 'cart',
  initialState: defaultState,
  reducers: {
    increment: (state, action) => {
      const item = state.find(item => item.id === action.payload);
      if (item && item.count < 25) {
        item.count += 1;
      }
    },
    decrement: (state, action) => {
      const index = state.findIndex(item => item.id === action.payload);
      if (index !== -1) {
        const item = state[index];
        if (item.count > 1) {
          item.count -= 1;
        } else if (item.count === 1) {
          state.splice(index, 1);
        }
      }
    },
    addItem: (state, action) => {
      const newItem = {
        id: Date.now(),
        title: action.payload.title,
        count: action.payload.count,
      };
      state.push(newItem);
    },
  },
});

export const { increment, decrement, addItem } = cartSlice.actions;
export default cartSlice.reducer;