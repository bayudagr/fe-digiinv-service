import { lazy, useEffect } from "react"
import { useCookies } from "../../hook/useCookies"
import { useHistory, useLocation } from "react-router-dom"
import Error404 from "./Error404"

// const Auth = lazy(() => import("pages/auth"))
// const Error404 = lazy(() => import("lib/component/global/Error404"))

const DefaultRouteHandler = () => {
    const { cookies } = useCookies()
    const history = useHistory()
    const location = useLocation()

    console.log(location.pathname)

    useEffect(() => {
        if (!cookies?.isLoggedIn) {
            history.push(`/auth?referer=${location.pathname}`)
        } else if (cookies?.isLoggedIn && location.pathname == "/") {
            history.push(`/auth`)
        }
    }, [])

    return cookies?.isLoggedIn ? <Error404 /> : <></>
}

export default DefaultRouteHandler
