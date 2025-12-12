import { Tag, Typography } from "antd"
import { EnvironmentOutlined } from "@ant-design/icons"
import { motion } from "framer-motion"

const EventWrapperBg = {
    background: "var(--whiteness)",
    textAlign: "center",
}

const Event = () => {
    const motionVariants = {
        rightOut: { x: "80%" },
        rightIn: { x: 0 },
        leftOut: { x: "-80%" },
        leftIn: { x: 0 },
        zoomIn: { scale: 1 },
        zoomOut: { scale: 0 },
    }
    return (
        <div className="invtee-content-event-wrapper" style={EventWrapperBg}>
            <motion.div
                variants={motionVariants}
                initial="zoomOut"
                whileInView="zoomIn"
                viewport={{ amount: 0.1 }}
                transition={{ duration: 1 }}
            >
                <div style={{ marginLeft: -50 }}>
                    <Typography.Text
                        style={{
                            fontFamily: "var(--font-playfair-display)",
                            fontSize: 20,
                        }}
                    >
                        Wedding
                    </Typography.Text>
                </div>
                <div style={{ marginRight: -30, marginTop: -30 }}>
                    <Typography.Title
                        style={{
                            fontFamily: "var(--font-alex-brush)",
                            color: "var(--golden)",
                        }}
                    >
                        Day
                    </Typography.Title>
                </div>
            </motion.div>

            <div
                style={{ display: "flex", flexDirection: "column", rowGap: 24 }}
            >
                <motion.div
                    variants={motionVariants}
                    initial="rightOut"
                    whileInView="rightIn"
                    viewport={{ amount: 0.1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            background: "rgba(255,255,255,0.8)",
                            alignItems: "flex-start",
                            padding: 24,
                        }}
                    >
                        <Typography.Text
                            style={{
                                fontSize: 24,
                                fontFamily: "var(--font-fauna-one)",
                            }}
                        >
                            Akad Nikah
                        </Typography.Text>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-start",
                            }}
                        >
                            <Typography.Text style={{ fontWeight: 600 }}>
                                Sabtu, 10 Januari 2025
                            </Typography.Text>
                            <Typography.Text>18:00 - Selesai</Typography.Text>
                            <Typography.Text style={{ fontWeight: 600 }}>
                                Gedung Xyz
                            </Typography.Text>
                            <Typography.Text>
                                Jl. Bahagia Selalu, Sehat Sentosa
                            </Typography.Text>
                            <Tag
                                icon={<EnvironmentOutlined />}
                                style={{ margin: "5px 0" }}
                            >
                                View on map
                            </Tag>
                        </div>
                    </div>
                </motion.div>
                <motion.div
                    variants={motionVariants}
                    initial="leftOut"
                    whileInView="leftIn"
                    viewport={{ amount: 0.1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            background: "rgba(255,255,255,0.8)",
                            alignItems: "flex-end",
                            padding: 24,
                        }}
                    >
                        <Typography.Text
                            style={{
                                fontSize: 24,
                                fontFamily: "var(--font-fauna-one)",
                            }}
                        >
                            Resepsi
                        </Typography.Text>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "flex-end",
                            }}
                        >
                            <Typography.Text style={{ fontWeight: 600 }}>
                                Sabtu, 10 Januari 2025
                            </Typography.Text>
                            <Typography.Text>20:00 - 22:00</Typography.Text>
                            <Typography.Text style={{ fontWeight: 600 }}>
                                Gedung Xyz
                            </Typography.Text>
                            <Typography.Text>
                                Jl. Bahagia Selalu, Sehat Sentosa
                            </Typography.Text>
                            <Tag
                                icon={<EnvironmentOutlined />}
                                style={{ margin: "5px 0" }}
                            >
                                View on map
                            </Tag>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Event
