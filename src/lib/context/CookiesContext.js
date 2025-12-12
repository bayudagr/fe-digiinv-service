import { createContext, lazy, useEffect, useState } from "react"
import UserPhoto from "assets/icon/icon_noemployee.gif"

export const CookiesContext = createContext({})

export const CookiesContextProvider = ({ children }) => {
    const [cookies, setCookies] = useState(
        localStorage.getItem("cookies")
            ? JSON.parse(localStorage.getItem("cookies"))
            : {}
    )

    // const initialCookies = {
    //     user: {
    //         isLoggedIn: false,
    //         photo: UserPhoto,
    //         username: undefined,
    //         nickname: undefined,
    //     },
    // }

    const provider = {
        cookies,
        setCookies,
    }

    // useEffect(() => {
    //     let ignore = false

    //     if (!ignore) {
    //         setCookies(initialCookies)
    //     }

    //     return () => {
    //         ignore = true
    //     }
    // }, [])

    return (
        <CookiesContext.Provider value={provider}>
            {children}
        </CookiesContext.Provider>
    )
}

export default CookiesContextProvider
