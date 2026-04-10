export const decodeFromBase64 = (encoding) => {
    const binaryData = atob(encoding)
    const bytes = Uint8Array.from(binaryData, (value)=>value.charCodeAt(0))
    const decoding = new TextDecoder().decode(bytes)
    return decoding
}