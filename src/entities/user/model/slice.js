import { createSlice } from "@reduxjs/toolkit"
import { userType } from "./types"

const initialState = userType({
    email: "",
    name: "",
    token: "",
})

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser(state, action) {
            Object.assign(state, action.payload)
        },
        removeUser() {
            return initialState
        }
    }
})

export const userReducer = userSlice.reducer
export const { setUser, removeUser } = userSlice.actions
