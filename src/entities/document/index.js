export { DOCUMENT_TYPES } from "./const/document-types"

export { buildDocument } from "./lib/build-document"

export { getDocumentState, getDocumentBody, getDocumentAccessDate, getDocumentPatches } from "./model/selectors"
export { documentReducer, setDocument, resetDocument } from "./model/slice"
export { documentType, documentPatchType } from "./model/types"

export { DocumentItem } from "./ui/DocumentItem"
export { DocumentPatchItem } from "./ui/DocumentPatchItem"