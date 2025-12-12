import React, { useContext, useEffect, useState } from "react"
import { Avatar, Divider, List, Skeleton } from "antd"
import InfiniteScroll from "react-infinite-scroll-component"
import { GuestContext } from "context/modules/guest/index"
const GuestListing = () => {
    const { handleOpenFormModal } = useContext(GuestContext)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState([])
    const [page, setPage] = useState(1)
    const loadMoreData = () => {
        if (loading) {
            return
        }
        setLoading(true)
        fetch(
            `https://660d2bd96ddfa2943b33731c.mockapi.io/api/users/?page=${page}&limit=10`
        )
            .then((res) => res.json())
            .then((res) => {
                const results = Array.isArray(res) ? res : []
                setData([...data, ...results])
                setLoading(false)
                setPage(page + 1)
            })
            .catch(() => {
                setLoading(false)
            })
    }
    useEffect(() => {
        loadMoreData()
    }, [])
    return (
        <div
            id="scrollableDiv"
            style={{
                height: "calc(100vh - 220px)",
                overflow: "auto",
                padding: "0 16px",
            }}
        >
            <InfiniteScroll
                dataLength={data.length}
                next={loadMoreData}
                hasMore={data.length < 50}
                loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
                endMessage={<Divider plain>It is all, nothing more</Divider>}
                scrollableTarget="scrollableDiv"
            >
                <List
                    dataSource={data}
                    renderItem={(item) => (
                        <List.Item
                            key={item.email}
                            onClick={() => handleOpenFormModal("edit")}
                        >
                            <List.Item.Meta
                                avatar={
                                    <Avatar
                                        style={{
                                            backgroundColor: "#fde3cf",
                                            color: "#f56a00",
                                        }}
                                    >
                                        {`${item.name?.[0]}${
                                            item.name.trim().split(" ").length >
                                                1 &&
                                            item.name.trim().split(" ")?.[
                                                item.name.trim().split(" ")
                                                    .length - 1
                                            ]?.[0]
                                        }`}
                                    </Avatar>
                                }
                                title={
                                    <a href="https://ant.design">{item.name}</a>
                                }
                                description={item.email}
                            />
                        </List.Item>
                    )}
                />
            </InfiniteScroll>
        </div>
    )
}
export default GuestListing
