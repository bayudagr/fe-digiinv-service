import {
    Card,
    Typography,
    Button,
    Empty,
    Popover,
    Menu,
    Row,
    Col,
    Divider,
} from "antd"
import { useTranslation } from "lib/hook/useTranslation"
import { EditOutlined } from "@ant-design/icons"
import { Fragment, useEffect, useState } from "react"
import styled from "styled-components"

const CardContentWrapper = styled.div`
    height: 250px;
    overflow-y: auto;
`

const CardTitle = () => {
    return (
        <Typography.Text className="dashboard-title">
            {useTranslation("MyMemo", "My Memo")}
        </Typography.Text>
    )
}

const CardExtra = () => {
    return (
        <Button className="dashboard-button">
            {/* <EditOutlined /> */}
            {useTranslation("AddMemo", "Add Memo")}
        </Button>
    )
}

const CardContent = ({ filteredMemo }) => {
    return (
        <CardContentWrapper>
            {filteredMemo?.length === 0 ? (
                <Empty />
            ) : (
                filteredMemo?.map((item, i) => {
                    return (
                        <Fragment key={i}>
                            <Row style={{ padding: "15px 20px" }}>
                                <Col
                                    span={24}
                                    style={{ color: "var(--primary-color)" }}
                                >
                                    {item?.memo}
                                </Col>
                            </Row>
                            <Divider style={{ margin: "0" }} />
                        </Fragment>
                    )
                })
            )}
        </CardContentWrapper>
    )
}

const PopAction = () => {
    return (
        <Menu
            items={[
                {
                    key: 0,
                    label: "Active",
                },
                {
                    key: 1,
                    label: "Done",
                },
                {
                    key: 2,
                    label: "Cancelled",
                },
            ]}
        />
    )
}

const MemoDashboard = () => {
    const [memoList, setMemoList] = useState([])
    const [showMore, setShowMore] = useState(false)
    const [activeTabKey, setActiveTabKey] = useState(0)
    const label = {
        labelShowMore: useTranslation("ViewMore", "View More"),
        labelShowLess: useTranslation("ViewLess", "View Less"),
    }

    const handleChangeTab = (key) => {
        setActiveTabKey(key)
    }

    const memo = [
        {
            memo: "Beli wortel buat pakan kecoa",
            status: 0,
        },
        {
            memo: "Restock mencit jumper buat cornsnake",
            status: 1,
        },
        {
            memo: "Order gex size XL 2 pcs",
            status: 2,
        },
        {
            memo: "Rakit enclosure arboreal 20 x 35",
            status: 0,
        },
        {
            memo: "Order ulat hongkong pakan sling",
            status: 2,
        },
        {
            memo: "Restock forest bark snake bedding",
            status: 2,
        },
    ]

    const tabList = [
        {
            key: 0,
            tab: "Active",
        },
        {
            key: 1,
            tab: "Done",
        },
        {
            key: 2,
            tab: "Cancelled",
        },
    ]

    const contentList = {
        tab_0: (
            <CardContent
                filteredMemo={memoList?.filter((item) => item.status === 0)}
            />
        ),
        tab_1: (
            <CardContent
                filteredMemo={memoList?.filter((item) => item.status === 1)}
            />
        ),
        tab_2: (
            <CardContent
                filteredMemo={memoList?.filter((item) => item.status === 2)}
            />
        ),
    }

    useEffect(() => {
        let ignore = false

        if (!ignore) {
            setMemoList(memo)
        }

        return () => {
            ignore = true
        }
    }, [])

    return (
        <Card
            className="dashboard-card"
            title={<CardTitle />}
            extra={<CardExtra />}
            tabList={tabList}
            activeTabKey={activeTabKey}
            onTabChange={handleChangeTab}
        >
            {contentList[`tab_${activeTabKey}`]}
            {/* <Row>
                <Col span={24} align="center">
                    <Typography.Text className="text-link">
                        {showMore ? label.labelShowLess : label.labelShowMore}
                    </Typography.Text>
                </Col>
            </Row> */}
        </Card>
    )
}

export default MemoDashboard
