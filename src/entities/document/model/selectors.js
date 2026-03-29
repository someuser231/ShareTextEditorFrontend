import { createSelector } from "@reduxjs/toolkit"

export const getDocumentState = (state) => state.documentReducer

export const getDocumentBody = createSelector(
    [getDocumentState],
    (document) => document.body
)

export const getDocumentDate = createSelector(
    [getDocumentState],
    (document) => document.date
)