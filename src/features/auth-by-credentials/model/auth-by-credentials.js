import { fetchToken } from "../api/fetch-token"
import { setUser, userType } from "@/entities/user"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const authByCredentials = createAsyncThunk(
    "authByCredentials",
    async ({name, password}, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const token = await fetchToken(name, password)

            const user = userType({
                email: "",
                name: name,
                token: token
            })
            dispatch(setUser(user))
        } catch (err) {
            return rejectWithValue(err.message)
        }
    }
)