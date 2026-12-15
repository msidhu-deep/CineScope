// FavoritesContext.js - keeps the favorites list using useReducer
import { createContext, useReducer } from 'react';

export const FavoritesContext = createContext();

// The reducer decides how the favorites list changes
function favoritesReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      // Do not add the same movie twice
      if (state.some((movie) => movie.id === action.movie.id)) {
        return state;
      }
      return [...state, action.movie];
    case 'REMOVE':
      return state.filter((movie) => movie.id !== action.id);
    default:
      return state;
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  return (
    <FavoritesContext.Provider value={{ favorites, dispatch }}>
      {children}
    </FavoritesContext.Provider>
  );
}
