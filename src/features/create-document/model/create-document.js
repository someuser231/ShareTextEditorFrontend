import { documentType, resetDocument } from "@/entities/document";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const createDocument = createAsyncThunk(
    "createDocument",
    async ({ docName, docType }, thunkApi) => {
        const { dispatch, rejectWithValue } = thunkApi
        try {
            if (docName == "" || docName == undefined) {
                throw new Error("Document name is empty")
            }

            const doc = documentType({
                name: docName,
                type: docType
            })
            dispatch(resetDocument(doc))
        } catch (err) {
            return rejectWithValue(err.message)
        }
    }
)