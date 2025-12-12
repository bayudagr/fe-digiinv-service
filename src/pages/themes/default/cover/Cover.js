import { Button, Typography } from "antd"
import moment from "moment"
import { MailOutlined } from "@ant-design/icons"
import { useContext, useState } from "react"
import styled from "styled-components"
import { GlobalContext } from "context/GlobalContext"

const CoverContainer = styled.div`
    background: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
        url(${process.env
            .REACT_APP_ENDPOINT_LIB}invtee/demo/beautiful-couple-having-their-wedding-beach.jpg);
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
`

const Cover = () => {
    const { recipient, setOpen } = useContext(GlobalContext)
    // const transitionClass = open
    //     ? "invtee-cover-container-dismissed"
    //     : "invtee-cover-container-show"
    // const containerClass = ["invtee-cover-container", ...[transitionClass]]
    return (
        // <CoverContainer className={containerClass?.join(" ")}>
        <CoverContainer className="invtee-cover-container">
            <div className="invtee-cover-wrapper">
                <div className="invtee-main-title">
                    <div className="invtee-main-title-first">
                        <Typography.Text
                            level={5}
                            style={{
                                fontFamily: "var(--font-playfair-display)",
                                fontSize: 13,
                                color: "#fff",
                                textAlign: "center",
                            }}
                        >
                            THE WEDDING OF
                        </Typography.Text>
                    </div>
                    <div className="invtee-main-title-second">
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-great-vibes)",
                                fontSize: 38,
                                color: "#fff",
                                textAlign: "center",
                            }}
                        >
                            Galih & Ratna
                        </Typography.Text>
                    </div>
                    <div className="invtee-main-title-third">
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-courier-prime)",
                                fontSize: 14,
                                color: "#fff",
                                textAlign: "center",
                            }}
                        >
                            {moment("2025-12-12").format("DD . MM . YYYY")}
                        </Typography.Text>
                    </div>
                </div>
                <div className="invtee-main-receiver">
                    <div className="invtee-main-receiver-greetings">
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-family)",
                                fontSize: 12,
                                color: "#fff",
                                textAlign: "center",
                            }}
                        >
                            Kepada Yth. Bapak/Ibu/Saudara/i:
                        </Typography.Text>
                    </div>
                    <div className="invtee-main-receiver-name">
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-playfair-display)",
                                fontSize: 18,
                                color: "#fff",
                                textAlign: "center",
                            }}
                        >
                            {recipient}
                        </Typography.Text>
                    </div>
                    <div className="invtee-main-receiver-note">
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-family)",
                                fontSize: 10,
                                color: "#fff",
                                textAlign: "center",
                            }}
                        >
                            Mohon maaf apabila ada kesalahan penulisan nama dan
                            gelar.
                        </Typography.Text>
                    </div>
                    <div className="invtee-main-btn-open-invitation">
                        <Button
                            icon={<MailOutlined />}
                            color="default"
                            variant="outlined"
                            ghost
                            onClick={() => setOpen((prevState) => !prevState)}
                        >
                            Open Invitation
                        </Button>
                    </div>
                </div>
            </div>
        </CoverContainer>
    )
}

export default Cover
