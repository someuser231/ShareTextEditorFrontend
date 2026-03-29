import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchDocument } from "../api/fetch-document"
import { getUserToken } from "@/entities/user"
import { documentType, setDocument } from "@/entities/document"

export const loadFromServer = createAsyncThunk(
    "loadFromServer",
    async ({docName}, thunkApi) => {
        const { dispatch, rejectWithValue, getState } = thunkApi
        try {
            const state = getState()
            const token = getUserToken(state)
            if (!token) {
                throw new Error("Token is empty")
            }

            const response = await fetchDocument(token, docName)

            const binaryData = atob(response.document_body)
            const bytes = Uint8Array.from(binaryData, (value)=>value.charCodeAt(0))
            const decBody = new TextDecoder().decode(bytes)
            
            const document = documentType({
                name: docName,
                type: "text/markdown",
                body: decBody,
            })
            dispatch(setDocument(document))
        }
        catch (err) {
            return rejectWithValue(err.message)
        }
    }
)