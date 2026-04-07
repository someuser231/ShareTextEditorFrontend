import { createSlice } from "@reduxjs/toolkit";
import { documentType } from "./types";

const initialState = documentType({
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
    }
})

export const documentReducer = documentSlice.reducer
export const { setDocument } = documentSlice.actions