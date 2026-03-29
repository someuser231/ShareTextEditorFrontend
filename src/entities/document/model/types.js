export const documentType = (data = {}) => {
    const res = {}

    if (data.name != undefined) res.name = data.name
    if (data.type != undefined) res.type = data.type
    if (data.body != undefined) res.body = data.body

    res.date = (new Date()).toString()

    return res
}