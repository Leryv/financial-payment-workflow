import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Locale, ThemeMode } from '../types/domain';

export const LOCALE_STORAGE_KEY = 'andika_locale';
export const THEME_STORAGE_KEY = 'andika_theme';

export interface UiState {
  locale: Locale;
  theme: ThemeMode;
}

export function loadInitialLocale(): Locale {
  if (typeof window === 'undefined') {
    return 'en';
  }
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

export function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function createInitialUiState(): UiState {
  return {
    locale: 'en',
    theme: 'light',
  };
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: createInitialUiState,
  reducers: {
    setLocale(state, action: PayloadAction<Locale>) {
      state.locale = action.payload;
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
    },
    toggleTheme(state) {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { setLocale, setTheme, toggleTheme } = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
