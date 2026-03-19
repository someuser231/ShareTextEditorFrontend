export const validatePassword = (pas) => {
    if (pas.length < 8) return false
    
    return true
}