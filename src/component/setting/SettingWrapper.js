import { Row, Col, Typography } from "antd"

const SettingWrapper = ({ children, title }) => {
    return (
        <Row gutter={[16, 16]} style={{ height: "calc(100% - 32px)" }}>
            <Col span={24}>
                <Typography.Text className="title-grey">
                    {title}
                </Typography.Text>
                {children}
            </Col>
        </Row>
    )
}

export default SettingWrapper
