import { createSelector } from "@reduxjs/toolkit"

export const getUserState = (state) => state.userReducer

export const getUserName = createSelector(
    [getUserState],
    (user) => user.name
)

export const getUserEmail = createSelector(
    [getUserState],
    (user) => user.email
)

export const getUserToken = createSelector(
    [getUserState],
    (user) => user.token
)