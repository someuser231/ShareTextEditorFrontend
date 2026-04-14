import { createAsyncThunk } from "@reduxjs/toolkit"
import { buildDocument, DOCUMENT_TYPES, setDocument } from "@/entities/document"
import { decodeFromBase64, fetchWithToken } from "@/shared/lib"

export const loadFromServer = createAsyncThunk(
    "loadFromServer",
    async ({ token, docId, docName, reqPatchId }, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            if (!token) {
                throw new Error("Token is empty")
            }

            const response = await fetchWithToken(
                token, "/load", "POST",
                JSON.stringify({id: docId, name: docName, required_patch_id: reqPatchId})
            )
            const decBody = decodeFromBase64(response.body)
            const document = buildDocument({
                inpId: response.id,
                inpName: response.name,
                inpType: DOCUMENT_TYPES.MARKDOWN.TYPE,
                inpBody: decBody,
                inpPatches: response.patches,
                inpCreationTime: response.creation_time
            })

            dispatch(setDocument(document))
        }
        catch (err) {
            return rejectWithValue(err.message)
        }
    }
)