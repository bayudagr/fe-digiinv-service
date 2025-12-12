import { Typography } from "antd"
import moment, { duration } from "moment"
import styled from "styled-components"
import Countdown from "./Countdown"
import { DownOutlined } from "@ant-design/icons"
import useOnScreen from "helper/hooks/usOnScreen"
import { useContext } from "react"
import { GlobalContext } from "context/GlobalContext"
import { motion } from "framer-motion"

const HeroContainerStyled = {
    background: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
        url(${process.env.REACT_APP_ENDPOINT_LIB}invtee/demo/bride-groom-having-their-wedding-beach.jpg)`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    position: "absolute",
}

const Hero = () => {
    // const { isVisibleContentElemStart, open } = useContext(GlobalContext)
    // const isVisibleContentElemStart = true
    // const open = true
    // const transitionClass = isVisibleContentElemStart
    //     ? ["invtee-trans-zoom-out"]
    //     : []
    // const wrapperClass = ["invtee-hero-wrapper", ...transitionClass]
    return (
        <>
            <div
                className="invtee-hero-container invtee-abs-full"
                style={HeroContainerStyled}
            >
                <motion.div
                    initial={{ scale: 1 }}
                    animation={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="invtee-hero-wrapper">
                        <div className="invtee-main-title">
                            <div className="invtee-main-title-first">
                                <Typography.Text
                                    level={5}
                                    style={{
                                        fontFamily:
                                            "var(--font-playfair-display)",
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
                                    {moment("2025-12-12").format(
                                        "DD . MM . YYYY"
                                    )}
                                </Typography.Text>
                            </div>
                        </div>
                        <div className="invtee-hero-countdown-wrapper">
                            {/* <Countdown /> */}
                            <div className="invtee-arrow-down-pulse">
                                <div className="invtee-arrow-down-pulse-first">
                                    <DownOutlined />
                                </div>
                                <div className="invtee-arrow-down-pulse-second">
                                    <DownOutlined />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    )
}

export default React.memo(Hero)
