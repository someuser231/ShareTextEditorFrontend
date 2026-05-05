import { setUser, userType } from "@/entities/user";
import { fetchWithToken } from "@/shared/lib";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const changeEmail = createAsyncThunk(
    "changeEmail",
    async ({token, newEmail}, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const response = await fetchWithToken(
                token, "/user/changemail", "POST",
                JSON.stringify({email:newEmail})
            )
            
            const user = userType({
                email: response.email,
                name: response.name,
                token: response.token,
            })
            
            dispatch(setUser(user))
        } catch (err) {
            return rejectWithValue(err.message)
        }
    }
)
