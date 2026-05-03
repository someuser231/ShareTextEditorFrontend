import { DOCUMENT_TYPES } from "@/entities/document"

export const getDocExt = (fileType) => {
    try {
        for (const type of Object.values(DOCUMENT_TYPES)) {
            if (fileType == type.TYPE) {
                return type.FILE_EXT
            }
        }
    } catch (err) {
        throw err
    }
}
