import { documentPatchType, documentType } from "../model/types"

export const buildDocument = (inpName, inpType, inpBody, inpPatches, inpCreationTime) => {
    const patches = inpPatches.map( (patch) => documentPatchType({
        id: patch.patch_id,
        name: patch.patch_name,
        creatorName: patch.creator_name,
        creationTime: patch.creation_time
    }))

    const document = documentType({
        name: inpName,
        type: inpType,
        body: inpBody,
        patches: patches,
        creationTime: inpCreationTime
    })

    return document
}