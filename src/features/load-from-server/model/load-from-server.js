import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchDocument } from "../api/fetch-document"
import { getUserToken } from "@/entities/user"
import { buildDocument, DOCUMENT_TYPES, setDocument } from "@/entities/document"

export const loadFromServer = createAsyncThunk(
    "loadFromServer",
    async ({docName, reqPatchId}, thunkApi) => {
        const { dispatch, rejectWithValue, getState } = thunkApi
        try {
            const state = getState()
            const token = getUserToken(state)
            if (!token) {
                throw new Error("Token is empty")
            }

            const response = await fetchDocument(token, docName, reqPatchId)

            const binaryData = atob(response.document_body)
            const bytes = Uint8Array.from(binaryData, (value)=>value.charCodeAt(0))
            const decBody = new TextDecoder().decode(bytes)

            const document = buildDocument(response.document_name, DOCUMENT_TYPES.MARKDOWN.TYPE, decBody, response.document_patches, response.creation_time)

            dispatch(setDocument(document))
        }
        catch (err) {
            return rejectWithValue(err.message)
        }
    }
)