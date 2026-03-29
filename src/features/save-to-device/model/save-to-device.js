export const saveToDevice = (doc) => {
    try {
        const blob = new Blob([doc.body], { type: doc.type })

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')

        link.href = url
        link.download = doc.name
        document.body.appendChild(link)
        link.click()

        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    } catch (err) {
        throw err
    }
}