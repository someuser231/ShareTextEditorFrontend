import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchDocument } from "../api/fetch-document"
import { buildDocument, DOCUMENT_TYPES, setDocument } from "@/entities/document"
import { decodeFromBase64 } from "@/shared/lib"

export const loadFromServer = createAsyncThunk(
    "loadFromServer",
    async ({ token, docId, docName, reqPatchId }, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            if (!token) {
                throw new Error("Token is empty")
            }

            const response = await fetchDocument(token, docId, docName, reqPatchId)
            const decBody = decodeFromBase64(response.document_body)
            const document = buildDocument({
                inpId: response.document_id,
                inpName: response.document_name,
                inpType: DOCUMENT_TYPES.MARKDOWN.TYPE,
                inpBody: decBody,
                inpPatches: response.document_patches,
                inpCreationTime: response.creation_time
            })

            dispatch(setDocument(document))
        }
        catch (err) {
            return rejectWithValue(err.message)
        }
    }
)