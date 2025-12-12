import Default from "./themes/default"
import Magazine from "./themes/magazine"
import moment from "moment"

const TemplateLoader = (props) => {
    const { clientId } = props
    const licenseList = [
        {
            CLIENT_ID: "galih-ratna",
            PACKAGE: "LEGACY",
            THEME: "default",
            LICENSE_DATE: moment("2025-11-01"),
            EXPIRED_DATE: moment("2026-11-01"),
        },
        {
            CLIENT_ID: "romeo-juliet",
            PACKAGE: "ESSENTIALS",
            THEME: "magazine",
            LICENSE_DATE: moment("2025-11-01"),
            EXPIRED_DATE: moment("2026-11-01"),
        },
    ]

    const license =
        licenseList?.filter((v) => v.CLIENT_ID === clientId)?.[0] || {}
    console.log("template loader")

    switch (license?.THEME) {
        case "default":
            return <Default {...props} />
        case "magazine":
            return <Magazine {...props} />
        default:
            return <p style={{ color: "orange" }}>Theme is not found!</p>
    }
}

export default TemplateLoader
