import { getUserToken } from "@/entities/user"
import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchDocument } from "../api/fetch-document"
import { getDocumentState } from "@/entities/document"

export const saveToServer = createAsyncThunk(
    "saveToServer",
    async (_, thunkApi) => {
        const { getState } = thunkApi

        try {
            const state = getState()

            const token = getUserToken(state)
            if (!token) {
                throw new Error("Token is empty")
            }

            const document = getDocumentState(state)
            console.log(document.name)
            const blob = new Blob([document.body], { type: document.type })
            const reader = new FileReader()
            reader.readAsDataURL(blob)

            return new Promise((resolve, reject) => {
                try {
                    reader.onloadend = async () => {
                        const base64 = reader.result.split(",")[1]
                        
                        const response = await fetchDocument(token, document.name, base64)
                        resolve(response)
                    }
                }
                catch (err) {
                    reject(err)
                }
            })
            
        } catch (err) {
            throw err
        }

        
    }
)