import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

import selectedProductReducer from "./selectedProductSlice";

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["selectedProduct"],
};

const rootReducer = combineReducers({
  selectedProduct: selectedProductReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
