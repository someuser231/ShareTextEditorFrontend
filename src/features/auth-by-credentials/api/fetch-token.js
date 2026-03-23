export const fetchToken = async (name, password) => {
    try {
        const response = await fetch("http://localhost:8080" + "/login", {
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
        
        return response.text()
    } catch (err) {
        throw new Error(err)
    }
    
}