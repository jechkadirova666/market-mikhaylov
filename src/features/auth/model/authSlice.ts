import { createSlice } from '@reduxjs/toolkit';

interface AuthState {
  isAuth: boolean;
}

const initialState: AuthState = {
  // Проверяем localStorage при загрузке
  isAuth: localStorage.getItem('isAuth') === 'true',
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state) => {
      state.isAuth = true;
      localStorage.setItem('isAuth', 'true');
    },
    logout: (state) => {
      state.isAuth = false;
      localStorage.removeItem('isAuth');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;