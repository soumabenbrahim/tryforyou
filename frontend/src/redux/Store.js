import { combineReducers, configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import storage from "redux-persist/lib/storage";
import authReducer from "./AuthSlice"
import cartReducer from "./CartSlice"
const persisteConfig={
    key:"root",
    storage,
    whiteList:["auth","cart"]
}
const rootReducer = combineReducers({
    auth:authReducer,
    cart:cartReducer,
})
const persisteRootReducer = persistReducer(persisteConfig,rootReducer)
export const store = configureStore({
    reducer:persisteRootReducer,
})
export const persistor = persistStore(store);
export default store;