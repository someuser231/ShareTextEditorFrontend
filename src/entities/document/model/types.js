export const documentType = (data = {}) => {
    const res = {}

    if (data.name != undefined) res.name = data.name
    if (data.type != undefined) res.type = data.type
    if (data.body != undefined) res.body = data.body
    if (data.patches != undefined) res.patches = data.patches

    res.date = (new Date()).toString()

    return res
}

export const documentPatchType = (data = {}) => {
    const res = {}

    if (data.name != undefined) res.name = data.name
    if (data.creatorName != undefined) res.creatorName = data.creatorName
    if (data.creationTime != undefined) res.creationTime = data.creationTime

    return res
}