import React from "react"
import { Route } from "react-router-dom"

const Index = ({ ...props }) => {
    const { context } = props
    const Context = context ?? null

    if (context) {
        return (
            <Context>
                <Route {...props} />
            </Context>
        )
    }

    return <Route {...props} />
}

export default Index
