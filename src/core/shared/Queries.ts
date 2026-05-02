const socialCodeMatch = (socialCode: string) => {
    return {
        $or: [
            {
                'facebookId': socialCode
            },
            {
                'googleId': socialCode
            }
        ]
    }
}

export {
    socialCodeMatch
}