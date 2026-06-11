export const formatDate = (date) => {
    const validDate = new Date(date.replace(/(\.\d{3})\d+/, "$1"))
    const replaced = `${validDate.getHours()}:${validDate.getMinutes()} ${validDate.getDate()}/${validDate.getMonth()}/${validDate.getFullYear()}`
    return replaced
}