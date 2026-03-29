import { fetchAuthData } from "../api/fetch-auth-data"
import { setUser, userType } from "@/entities/user"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const authByCredentials = createAsyncThunk(
    "authByCredentials",
    async ({name, password}, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const response = await fetchAuthData(name, password)

            const user = userType({
                email: response.email,
                name: response.name,
                token: response.token
            })
            dispatch(setUser(user))
        } catch (err) {
            return rejectWithValue(err.message)
        }
    }
)