export const userType = (data = {}) => {
    const res = {}
    
    if (data.email != undefined) res.email = data.email
    if (data.name != undefined) res.name = data.name
    if (data.token != undefined) res.token = data.token
    
    return res
}