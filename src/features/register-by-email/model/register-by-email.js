import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchAuthData } from "../api/fetch-auth-data"
import { setUser, userType } from "@/entities/user"

export const registerByEmail = createAsyncThunk(
    "registerByEmail",
    async ({email, name, password}, thunkApi) => {
        const {dispatch, rejectWithValue} = thunkApi
        try {
            const response = await fetchAuthData(email, name, password)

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