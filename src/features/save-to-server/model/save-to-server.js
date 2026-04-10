import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchDocument } from "../api/fetch-document"

export const saveToServer = createAsyncThunk(
    "saveToServer",
    async ({ token, doc }, thunkApi) => {
        try {
            if (!token) {
                throw new Error("Token is empty")
            }

            const blob = new Blob([doc.body], { type: doc.type })
            const reader = new FileReader()
            reader.readAsDataURL(blob)

            return new Promise((resolve, reject) => {
                try {
                    reader.onloadend = async () => {
                        const base64 = reader.result.split(",")[1]
                        
                        const response = await fetchDocument(token, doc.name, base64)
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