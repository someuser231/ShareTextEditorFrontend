import { buildDocument, DOCUMENT_TYPES, resetDocument } from "@/entities/document"
import { createAsyncThunk } from "@reduxjs/toolkit"

export const loadFromDevice = createAsyncThunk(
    "loadFromDevice",
    async ({ file }, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            const fileBody = await file.text()
            const document = buildDocument({
                inpName: file.name.substring(0, file.name.lastIndexOf(".")),
                inpType: DOCUMENT_TYPES.MARKDOWN.TYPE,
                inpBody: fileBody,
            })

            dispatch(resetDocument(document))
        } catch (err) {
            return rejectWithValue(err.message)
        }
    }
)
