import { createSelector } from "@reduxjs/toolkit"

export const getUserState = (state) => state.userReducer

export const getUserName = createSelector(
    [getUserState],
    (user) => user.name
)