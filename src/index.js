import GlobalContextProvider from "context/GlobalContext"
import "./assets/style/less/App.less"
import { lazy, Suspense } from "react"
import Splash from "component/global/Splash"

const TemplateLoader = lazy(() => import("./pages/TemplateLoader"))

const Index = (props) => {
    const { clientId } = props
    if (!clientId) {
        return <div>No Themes</div>
    }

    return (
        <GlobalContextProvider>
            <Suspense fallback={<Splash />}>
                <TemplateLoader {...props} />
            </Suspense>
        </GlobalContextProvider>
    )
}

export default Index
