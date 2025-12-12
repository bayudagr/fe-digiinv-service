import React from "react"
import { useHistory } from "react-router-dom"
import { Result, Button } from "antd"

import { LeftOutlined } from "@ant-design/icons"

export default function Error404() {
    const history = useHistory()

    const back = () => {
        history.push("/home")
    }

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                width: "100%",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <Result
                status="404"
                title="404"
                subTitle="Sorry, page is not found!"
            />
            <Button type="primary" onClick={() => back()}>
                <LeftOutlined /> Back to home
            </Button>
        </div>
    )
}
