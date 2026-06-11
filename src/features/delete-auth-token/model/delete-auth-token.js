import { removeUser } from "@/entities/user";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const deleteAuthToken = createAsyncThunk(
    "logout",
    async (_, thunkApi) => {
        const { rejectWithValue, dispatch } = thunkApi
        try {
            dispatch(removeUser())
        } catch (err) {
            return rejectWithValue(err)
        }
    }
) 
