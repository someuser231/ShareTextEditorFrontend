import { setUser, userType } from "@/entities/user"
import { fetchWithToken } from "@/shared/lib"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const changeUsername = createAsyncThunk(
    "changeUsername",
    async ({token, newName}, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const response = await fetchWithToken(
                token, "/user/changename", "POST",
                JSON.stringify({name:newName})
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
