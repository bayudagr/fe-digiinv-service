import { useContext } from "react"
import { LangContext } from "../context/LangContext"

export const useTranslation = (key = "", defaultText = "") => {
    const { dictionary } = useContext(LangContext)

    return dictionary?.[key.toUpperCase().trim()]
        ? dictionary?.[key.toUpperCase().trim()]
        : defaultText
}
