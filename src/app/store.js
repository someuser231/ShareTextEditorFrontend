import { documentReducer } from "@/entities/document";
import { userReducer } from "@/entities/user";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import sessionStorage from "redux-persist/lib/storage/session";

const combineReducer = combineReducers({
    userReducer,
    documentReducer
})

const persistCfg = {
    key: "root",
    storage: sessionStorage,
    whitelist: ["userReducer"]
}

const persistedReducer = persistReducer(persistCfg, combineReducer)

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getMiddleware) => getMiddleware({
        serializableCheck: {
            ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
    })
})

export const persistor = persistStore(store)