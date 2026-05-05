import { setUser, userType } from "@/entities/user"
import { fetchWithoutToken } from "@/shared/lib"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const authByCredentials = createAsyncThunk(
    "authByCredentials",
    async ({name, password}, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const response = await fetchWithoutToken(
                "/login", "POST",
                JSON.stringify({name: name, password: password})
            )
            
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
