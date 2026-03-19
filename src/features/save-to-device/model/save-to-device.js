export const saveToDevice = (docName, docType, docBody) => {
    const blob = new Blob([docBody], { type: docType })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = docName
    document.body.appendChild(link)
    link.click()

    document.body.removeChild(link)
    URL.revokeObjectURL(url)
}