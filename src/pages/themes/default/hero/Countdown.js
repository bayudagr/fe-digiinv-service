import { Col, Row, Space, Typography } from "antd"
import { getAbsoluteTime } from "helper/getAbsoluteTime"
import useCountdown from "helper/hooks/useCountdown"
import moment from "moment"

const Countdown = () => {
    const dateTimeTo = moment("2026-01-01")
    const { days, hours, minutes, seconds } = useCountdown(
        getAbsoluteTime(dateTimeTo)
    )
    return (
        <div className="invtee-hero-countdown">
            <Row
                style={{
                    justifyContent: "space-evenly",
                    textAlign: "center",
                    color: "#fff",
                }}
            >
                <Col span={6}>
                    <Space direction="vertical">
                        <Typography.Text className="invtee-countdown-timer">
                            {days}
                        </Typography.Text>
                        <Typography.Text className="invtee-countdown-timer-text">
                            Hari
                        </Typography.Text>
                    </Space>
                </Col>
                <Col span={6}>
                    <Space direction="vertical">
                        <Typography.Text className="invtee-countdown-timer">
                            {hours}
                        </Typography.Text>
                        <Typography.Text className="invtee-countdown-timer-text">
                            Jam
                        </Typography.Text>
                    </Space>
                </Col>
                <Col span={6}>
                    <Space direction="vertical">
                        <Typography.Text className="invtee-countdown-timer">
                            {minutes}
                        </Typography.Text>
                        <Typography.Text className="invtee-countdown-timer-text">
                            Menit
                        </Typography.Text>
                    </Space>
                </Col>
                <Col span={6}>
                    <Space direction="vertical">
                        <Typography.Text className="invtee-countdown-timer">
                            {seconds}
                        </Typography.Text>
                        <Typography.Text className="invtee-countdown-timer-text">
                            Detik
                        </Typography.Text>
                    </Space>
                </Col>
            </Row>
        </div>
    )
}

export default Countdown
