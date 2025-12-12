import BaseLayout from "component/global/layout/BaseLayout"
import DefaultTemplate from "./DefaultTemplate"
import { useContext, useEffect } from "react"
import { GlobalContext } from "context/GlobalContext"

const Index = (props) => {
    const { recipient } = props
    const { setRecipient } = useContext(GlobalContext)

    useEffect(() => {
        setRecipient(recipient || "TAMU UNDANGAN")
    }, [])
    return (
        <BaseLayout>
            <DefaultTemplate />
        </BaseLayout>
    )
}

export default Index
