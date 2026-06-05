import { configureStore } from '@reduxjs/toolkit';
import { ecommerceApi } from '@/services/ecommerce';
import countReducer from '@/features/countSlice/countSlice';
import cartReducer from '@/features/cartSlice/cartSlice';

export const makeStore = () =>
  configureStore({
    reducer: {
      count: countReducer,
      cart: cartReducer,
      [ecommerceApi.reducerPath]: ecommerceApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(ecommerceApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
