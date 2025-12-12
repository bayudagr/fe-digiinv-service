import { Card, Col, Row, Typography } from "antd"

const RsvpListing = ({ rsvpData }) => {
    return (
        <Row gutter={[16, 16]} style={{ paddingBottom: 24 }}>
            {rsvpData?.map((item) => (
                <Col span={24}>
                    <Card
                        size="small"
                        title={
                            <Typography.Text
                                style={{
                                    color: "var(--primary-color)",
                                }}
                            >
                                {item?.GUEST_NAME}
                            </Typography.Text>
                        }
                        className="ant-std-card"
                    >
                        <div>
                            <Typography.Text
                                italic
                                style={{ color: "var(--grey)" }}
                            >
                                {`"${item?.MESSAGE}"`}
                            </Typography.Text>
                        </div>
                        <div
                            style={{
                                textAlign: "right",
                                marginRight: 24,
                            }}
                        >
                            <Typography.Text
                                strong
                                style={{
                                    fontSize: 12,
                                    color: "var(--light-primary-color)",
                                }}
                            >
                                {item?.GUEST_FROM}
                            </Typography.Text>
                        </div>
                        <Card.Meta>
                            <div>test</div>
                        </Card.Meta>
                    </Card>
                </Col>
            ))}
        </Row>
    )
}

export default RsvpListing
