import { createSelector, createSlice } from "@reduxjs/toolkit"

export const getDocumentState = (state) => state.documentReducer

export const getDocumentBody = createSelector(
    [getDocumentState],
    (document) => document.body
)

export const getDocumentAccessDate = createSelector(
    [getDocumentState],
    (document) => document.accessDate
)

export const getDocumentPatches = createSelector(
    [getDocumentState],
    (document) => document.patches
)