import { createSlice } from "@reduxjs/toolkit";
import { documentType } from "./types";

const initialState = documentType({
    id: 0,
    name: "",
    type: "",
    body: "",
    patches: [],
    creationTime: "",
})

const documentSlice = createSlice({
    name: "document",
    initialState,
    reducers: {
        setDocument(state, action) {
            Object.assign(state, action.payload)
        },
        resetDocument(state, action) {
            return {
                ...initialState,
                ...action.payload
            }
        }
    }
})

export const documentReducer = documentSlice.reducer
export const { setDocument, resetDocument } = documentSlice.actions
