export const checkPasswordsMatch = (pas1, pas2) => {
    if (pas1 != pas2) {
        return false
    }
    return true
}