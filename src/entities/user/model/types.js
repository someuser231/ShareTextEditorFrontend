export const user = (data = {}) => {
    const res = {}
    
    if (data.email != undefined) res.email = data.email
    if (data.name != undefined) res.name = data.name
    if (data.password != undefined) res.password = data.password
    if (data.role != undefined) res.role = data.role
    
    return res
}