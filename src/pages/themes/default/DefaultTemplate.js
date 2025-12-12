import { Typography } from "antd"
import Cover from "./cover"
import Hero from "./hero/Hero"
import Content from "./content"
import { useContext, useMemo } from "react"
import { GlobalContext } from "context/GlobalContext"
import { motion } from "framer-motion"

const DefaultTemplate = () => {
    const { open, isVisibleContentElemStart, contentElemStartRef } =
        useContext(GlobalContext)
    // const memoizedHero = useMemo(
    //     () => (
    //         <Hero
    //             key="hero"
    //             isVisibleContentElemStart={isVisibleContentElemStart}
    //         />
    //     ),
    //     [isVisibleContentElemStart]
    // )
    // const memoizedContent = useMemo(
    //     () => (
    //         <Content/>
    //     ),
    //     [contentElemStartRef]
    // )
    return (
        <>
            <motion.div
                initial={{ zIndex: 3 }}
                animate={{ zIndex: open ? 2 : 3 }}
                transition={{ duration: 0 }}
                className="invtee-abs-full"
            >
                {/* <div className="invtee-abs-full"> */}
                <motion.div
                    initial={{ marginTop: 0, opacity: 1 }}
                    animate={{
                        marginTop: open ? "-100vh" : 0,
                        opacity: open ? 0 : 1,
                    }}
                    transition={{
                        marginTop: {
                            duration: 1,
                            ease: "easeOut",
                            delay: 0.5,
                        },
                        opacity: { duration: 1, ease: "easeIn" },
                    }}
                >
                    <Cover />
                </motion.div>
                {/* </div> */}
            </motion.div>
            <div className="invtee-abs-full" style={{ zIndex: 1 }}>
                {/* <Hero
                    open={open}
                    isVisibleContentElemStart={isVisibleContentElemStart}
                    /> */}
                {/* {memoizedHero} */}
                <Hero />
            </div>
            <motion.div
                initial={{ zIndex: 2 }}
                animate={{ zIndex: open ? 3 : 2 }}
                transition={{ duration: 0 }}
                className="invtee-abs-full invtee-content-container"
            >
                {/* <div className="invtee-abs-full invtee-content-container"> */}
                <Content />
                {/* {memoizedContent} */}
                {/* </div> */}
            </motion.div>
        </>
    )
}

export default DefaultTemplate
