import { resetFriends } from "@/entities/friends"
import { fetchWithToken } from "@/shared/lib"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const loadAllFriendsFromServer = createAsyncThunk(
    "loadAllFriendsFromServer",
    async ({ token }, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const response = await fetchWithToken(token, "/friend/get", "GET")
            dispatch(resetFriends(response != undefined ? response : []))
        } catch (err) {
            return rejectWithValue(err.message)
        }
    }
)
