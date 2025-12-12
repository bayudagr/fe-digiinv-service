import React from "react"

import { Space, Spin, Typography } from "antd"

export default function Splash({ customStyle }) {
    return (
        <div
            style={{
                width: "100%",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "var(--light-primary-color)",
                ...customStyle,
            }}
        >
            <Space direction="vertical" style={{ textAlign: "center" }}>
                <Typography.Text className="app-logo text-nowrap">
                    Invtee
                </Typography.Text>
                <Spin />
            </Space>
        </div>
    )
}
