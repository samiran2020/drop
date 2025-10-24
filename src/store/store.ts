import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {persistReducer, persistStore} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {authApi, authSlice} from '../features/auth/auth';
import {eventApi} from '../features/eventApi/eventApi';
import {
  publicationApi,
  publicationSlice,
} from '../features/publication/publicationAPI';
import {escapeApi, escapeSlice} from '../features/escapeApi/escapeApi';
import {bannerApi, bannerSlice} from '../features/banner/bannerAPI';
import {cartApi, cartSlice} from '../features/cartApi/cartApi';
import {profileApi, profileSlice} from '../features/profile/profileAPI';
import {baseApi} from '../features/baseApi';
// import {homeApi} from '../features/Home/home';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const authReducer = combineReducers({
  registerSlice: authSlice.reducer,
});
const persistedReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    persistedReducer,

    publicationSlice: publicationSlice.reducer,
    escapeSlice: escapeSlice.reducer,
    bannerSlice: bannerSlice.reducer,
    cartSlice: cartSlice.reducer,
    profileSlice: profileSlice.reducer,

    [authApi.reducerPath]: authApi.reducer,
    [publicationApi.reducerPath]: publicationApi.reducer,
    [escapeApi.reducerPath]: escapeApi.reducer,
    [eventApi.reducerPath]: eventApi.reducer,
    [bannerApi.reducerPath]: bannerApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [profileApi.reducerPath]: profileApi.reducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({serializableCheck: false}).concat([
      authApi.middleware,
      publicationApi.middleware,
      escapeApi.middleware,
      eventApi.middleware,
      bannerApi.middleware,
      cartApi.middleware,
      profileApi.middleware,
      baseApi.middleware,
    ]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const persistor = persistStore(store);
