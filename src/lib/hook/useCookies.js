import { useContext, useEffect, useState } from "react"
import { CookiesContext } from "../context/CookiesContext"

export const useCookies = () => {
    const { cookies, setCookies } = useContext(CookiesContext)

    const createCookies = (data) => {
        const cookiesData = {
            ...data,
            isLoggedIn: true,
            user: {
                ...data?.user,
                photo: data?.photo,
            },
        }
        storeCookies(cookiesData)
        setCookies(cookiesData)
    }

    const destroyCookies = () => {
        storeCookies({})
        setCookies({})
    }

    const storeCookies = (data) => {
        localStorage.setItem("cookies", JSON.stringify(data))
    }

    // useEffect(() => {
    //     setCookies(
    //         localStorage.getItem("cookies")
    //             ? JSON.parse(localStorage.getItem("cookies"))
    //             : {}
    //     )
    // }, [])

    return { cookies, createCookies, destroyCookies }
}
