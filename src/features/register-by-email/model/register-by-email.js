import { createAsyncThunk } from "@reduxjs/toolkit"
import { setUser, userType } from "@/entities/user"
import { fetchWithoutToken } from "@/shared/lib"

export const registerByEmail = createAsyncThunk(
    "registerByEmail",
    async ({email, name, password}, thunkApi) => {
        const {dispatch, rejectWithValue} = thunkApi
        try {
            const response = await fetchWithoutToken(
                "/register", "POST",
                JSON.stringify({name: name, email: email, password: password})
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