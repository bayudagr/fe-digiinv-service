import useOnScreen from "helper/hooks/usOnScreen"
import { useState } from "react"

export const GlobalContext = React.createContext({})

export const GlobalContextProvider = ({ children }) => {
    const [recipient, setRecipient] = useState(null)
    const [open, setOpen] = useState(false)
    // const [contentElemStartRef, isVisibleContentElemStart] = useOnScreen()

    const all_state = {
        recipient,
        setRecipient,
        open,
        setOpen,
    }

    const provider = {
        ...all_state,
    }

    return (
        <GlobalContext.Provider value={provider}>
            {children}
        </GlobalContext.Provider>
    )
}

export default GlobalContextProvider
