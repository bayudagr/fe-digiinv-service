import React from "react"
import PieChart from "./PieChart"
import BulletChart from "./BulletChart"

const ChartControl = (props) => {
    switch (props?.type) {
        case "pie":
            return <PieChart {...props?.config} />
        case "bullet":
            return <BulletChart {...props?.config} />
        default:
            return (
                <p style={{ color: "orange" }}>
                    Your chart type component is not found!
                </p>
            )
    }
}

export default React.memo(React.forwardRef(ChartControl))
