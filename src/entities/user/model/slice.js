import { createSlice } from "@reduxjs/toolkit"
import { user } from "./types"

const initialState = user({
    email: "",
    name: "",
    password: "",
    role: "guest"
})

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser(state, action) {
            Object.assign(state, action.payload)
        }
    }
})

export const userReducer = userSlice.reducer
export const { setUser } = userSlice.actions