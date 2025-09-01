if (!process.env.CAT_API_KEY) {
    throw new Error("don't setting CAT_API KEY")
}

export const CAT_API_KEY = process.env.CAT_API_KEY