import { Space } from "antd"
import Typography from "antd/es/typography/Typography"
import { GlobalContext } from "context/GlobalContext"
import { useContext } from "react"

const Intro = () => {
    const { recipient } = useContext(GlobalContext)
    return (
        <>
            <div className="invtee-content-bio-intro-greetings">
                <Space
                    direction="vertical"
                    style={{ textAlign: "center" }}
                    className="remove-flex-gap"
                >
                    <Typography.Text style={{ fontSize: 14 }}>
                        Kepada, Yth.
                    </Typography.Text>
                    <div style={{ marginTop: -7, marginBottom: 10 }}>
                        <Typography.Text style={{ fontSize: 12 }}>
                            Bapak/Ibu/Saudara/i
                        </Typography.Text>
                    </div>
                    <Typography.Text
                        style={{
                            fontFamily: "var(--font-playfair-display)",
                            fontSize: 22,
                            color: "val(--light-primary-color)",
                            textAlign: "center",
                        }}
                    >
                        {recipient}
                    </Typography.Text>
                </Space>
            </div>
            <div
                className="invtee-content-bio-intro-message"
                style={{ padding: 24 }}
            >
                <Typography.Paragraph
                    style={{
                        fontFamily: "var(--font-fauna-one)",
                        fontSize: 12,
                        textAlign: "center",
                    }}
                >
                    ASSALAMUALAIKUM WARAHMATULLAHI WABARAKATUH. DENGAN MEMOHON
                    RAHMAT RIDHA DARI ALLAH SUBHANAHU WA TA'ALA, KAMI MENGUNDANG
                    BAPAK/IBU/SAUDARA/I UNTUK BERKENAN MENGHADIRI ACARA
                    PERNIKAHAN KAMI:
                </Typography.Paragraph>
            </div>
        </>
    )
}

export default Intro
