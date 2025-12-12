import { Image, Typography } from "antd"
import Intro from "./Intro"

const BioWrapperBg = {
    background: `linear-gradient(180deg,rgba(255, 255, 255, 1) 40%, rgba(255, 255, 255, 0) 100%), url(${process.env.REACT_APP_ENDPOINT_LIB}invtee/demo/flowery-bg.jpg)`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    overflow: "hidden",
    marginTop: -1,
}

const Bio = ({ contentElemStartRef }) => {
    return (
        <div>
            <div
                ref={contentElemStartRef}
                className="invtee-content-bio-elem-start"
            />
            <div className="invtee-content-bio-wrapper" style={BioWrapperBg}>
                <div className="invtee-content-bio-intro-wrapper">
                    <Intro />
                </div>
                <div className="invtee-content-bio-title">
                    <div style={{ marginLeft: -90 }}>
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-playfair-display)",
                            }}
                        >
                            The
                        </Typography.Text>
                    </div>
                    <div style={{ marginRight: -20, marginTop: -20 }}>
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-alex-brush)",
                                color: "var(--golden)",
                                fontSize: 32,
                            }}
                        >
                            Beloved
                        </Typography.Text>
                    </div>
                    <div style={{ marginTop: -10 }}>
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-fauna-one)",
                                fontSize: 32,
                            }}
                        >
                            Bride & Groom
                        </Typography.Text>
                    </div>
                </div>
                <div
                    style={{
                        padding: 24,
                        marginBottom: 24,
                        position: "relative",
                    }}
                    className="invtee-content-bio-photo-wrapper clearfix"
                >
                    <div className="invtee-content-bio-photo invtee-content-bio-photo-bride">
                        <Image
                            src={`${process.env.REACT_APP_ENDPOINT_LIB}invtee/demo/beautiful-bride-white-wedding-dress-with-bouquet-veil.jpg`}
                            preview={false}
                        />
                        <div className="invtee-content-bio-photo-bride-intersection"></div>
                    </div>
                    <div className="invtee-content-bio-photo invtee-content-bio-photo-groom">
                        <Image
                            src={`${process.env.REACT_APP_ENDPOINT_LIB}invtee/demo/freepik__adjust__62727.jpeg`}
                            preview={false}
                        />
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            width: "32%",
                            position: "absolute",
                            right: 24,
                            top: 0,
                        }}
                    >
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-alex-brush)",
                                textAlign: "right",
                                fontSize: 36,
                            }}
                        >
                            Ratna
                        </Typography.Text>
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-playfair-display)",
                                textAlign: "right",
                                fontSize: 12,
                            }}
                        >
                            Putri kedua dari Bapak Hartono dan Ibu Sintya
                        </Typography.Text>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            width: "32%",
                            position: "absolute",
                            left: 24,
                            bottom: 0,
                        }}
                    >
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-alex-brush)",
                                textAlign: "left",
                                fontSize: 36,
                            }}
                        >
                            Galih
                        </Typography.Text>
                        <Typography.Text
                            style={{
                                fontFamily: "var(--font-playfair-display)",
                                textAlign: "left",
                                fontSize: 12,
                            }}
                        >
                            Putra pertama dari Bapak Indra dan Ibu Dinda
                        </Typography.Text>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default React.memo(Bio)
