import { documentPatchType, documentType } from "../model/types"

export const buildDocument = ({ inpId, inpName, inpType, inpBody, inpPatches, inpCreationTime }) => {
    const patches = inpPatches != null ? inpPatches.map( (patch) => documentPatchType({
        id: patch.patch_id,
        name: patch.patch_name,
        creatorName: patch.creator_name,
        creationTime: patch.creation_time
    })) : null

    const document = documentType({
        id: inpId,
        name: inpName,
        type: inpType,
        body: inpBody,
        patches: patches,
        creationTime: inpCreationTime
    })

    return document
}