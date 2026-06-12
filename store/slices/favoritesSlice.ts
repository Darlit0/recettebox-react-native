import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Favorite = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
};

type FavoritesState = {
  items: Favorite[];
};

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action: PayloadAction<Favorite>) => {
      const exists = state.items.find((fav) => fav.idMeal === action.payload.idMeal);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((fav) => fav.idMeal !== action.payload);
    },
    toggleFavorite: (state, action: PayloadAction<Favorite>) => {
      const exists = state.items.find((fav) => fav.idMeal === action.payload.idMeal);
      if (exists) {
        state.items = state.items.filter((fav) => fav.idMeal !== action.payload.idMeal);
      } else {
        state.items.push(action.payload);
      }
    },
    setFavorites: (state, action: PayloadAction<Favorite[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
