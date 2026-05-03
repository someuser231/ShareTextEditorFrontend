import { fetchWithToken } from "@/shared/lib"

export const saveToServer = async ({ token, doc, needCreate, patchName }) => {
    try {
        const blob = new Blob([doc.body], { type: doc.type })
        const reader = new FileReader()
        reader.readAsDataURL(blob)

        return new Promise((resolve, reject) => {
            try {
                reader.onloadend = async () => {
                    const base64 = reader.result.split(",")[1]
                   
                    const endpoint = needCreate ? "/create" : "/save"
                    const body = needCreate ? {
                        name: doc.name,
                        body: base64
                    } : {
                        id: doc.id,
                        patch_name: patchName,
                        body: base64
                    }

                    const response = await fetchWithToken(
                        token, endpoint, "POST",
                        JSON.stringify(body)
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
