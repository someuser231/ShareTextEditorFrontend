export const fetchAuthData = async (name, password) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({name: name, password: password})
        })

        if (!response.ok){
            const respTxt = await response.text()
            throw new Error(respTxt)
        }
        
        return response.json()
    } catch (err) {
        throw err
    }
    
}