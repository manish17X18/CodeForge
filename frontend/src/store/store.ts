import { configureStore } from "@reduxjs/toolkit";
import authSlice from '../slices/Auth'
import runCodeSlice from'../slices/runCode'

export const store=configureStore({
    reducer:{
        auth:authSlice,
        run:runCodeSlice
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;