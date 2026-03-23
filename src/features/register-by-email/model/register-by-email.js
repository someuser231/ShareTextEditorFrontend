import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchToken } from "../api/fetch-token"
import { setUser, userType } from "@/entities/user"

export const registerByEmail = createAsyncThunk(
    "registerByEmail",
    async ({email, name, password}, thunkApi) => {
        const {dispatch, rejectWithValue} = thunkApi
        try {
            const token = await fetchToken(email, name, password)

            const user = userType({
                email: email,
                name: name,
                token: token
            })

            dispatch(setUser(user))

        } catch (err) {
            return rejectWithValue(err.message)
        }
        

    }
)