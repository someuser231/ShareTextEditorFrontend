export const fetchAuthData = async (email, name, password) => {
    try {
        const response = await fetch(import.meta.env.VITE_API_URL + "/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({name: name, email: email, password: password})
        })

        if (!response.ok) {
            const respTxt = await response.text()
            throw new Error(respTxt)
        }
        
        return response.text()
    } catch (err) {
        throw err
    }
    
}