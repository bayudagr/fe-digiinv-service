import React, { useState } from "react"

export const LangContext = React.createContext({})

export const LangContextProvider = ({ children }) => {
    const [userLanguage, setUserLanguage] = useState("en")
    const [dictionary, setDictionary] = useState({})

    const provider = {
        userLanguage,
        setUserLanguage,
        dictionary,
    }
    return (
        <LangContext.Provider value={provider}>{children}</LangContext.Provider>
    )
}

export default LangContextProvider
