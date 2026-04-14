import { createAsyncThunk } from "@reduxjs/toolkit"
import { fetchWithToken } from "@/shared/lib"

export const saveToServer = createAsyncThunk(
    "saveToServer",
    async ({ token, doc }, thunkApi) => {
        try {
            const blob = new Blob([doc.body], { type: doc.type })
            const reader = new FileReader()
            reader.readAsDataURL(blob)

            return new Promise((resolve, reject) => {
                try {
                    reader.onloadend = async () => {
                        const base64 = reader.result.split(",")[1]
                        
                        const response = await fetchWithToken(
                            token, "/save", "POST",
                            JSON.stringify({name: doc.name, body: base64})
                        )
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