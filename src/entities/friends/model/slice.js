import { createSlice } from "@reduxjs/toolkit";

const initialState = []

const friendsSlice = createSlice({
    name: "friends",
    initialState,
    reducers: {
        resetFriends(state, action) {
            return action.payload
        }
    }
}) 

export const friendsReducer = friendsSlice.reducer
export const { resetFriends } = friendsSlice.actions
