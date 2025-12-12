import React from "react"

import { Spin } from "antd"

export default function Loading({ customStyle }) {
    return (
        <div
            style={{
                width: "100%",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                ...customStyle,
            }}
        >
            <Spin />
        </div>
    )
}
