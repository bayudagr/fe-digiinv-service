import { useHistory } from "react-router-dom"
import { Input, Space, Button, Typography } from "antd"
import ListingTable from "../global/layout/ListingTable"
import { useEffect, useState, useRef, useContext } from "react"
import { SearchOutlined } from "@ant-design/icons"
import ApplicationPath from "../global/constant/ApplicationPath"
import { SettingContext } from "context/setting"
import { paramsEncrypt } from "../../lib/helper/paramCrypto"

const SettingListingTable = ({ tabKey, datasource }) => {
    console.log(datasource)
    const { activeTab } = useContext(SettingContext)
    const [listingData, setListingData] = useState([])
    const searchInput = useRef(null)

    const history = useHistory()
    const { PATH_TO_SETTING } = ApplicationPath

    const handleSearch = (selectedKeys, confirm, dataIndex) => {
        confirm()
    }
    const handleReset = (clearFilters) => {
        clearFilters()
    }

    const handleMappingListing = () => {
        const data = []
        datasource?.DATA.forEach((item, key) => {
            const tempData = {}
            datasource?.COLUMN.forEach((col, colKey) => {
                tempData[col] = item[colKey]
            })
            data.push(tempData)
        })

        setListingData(data)
    }

    useEffect(() => {
        handleMappingListing()
    }, [datasource])

    return (
        <ListingTable
            style={{ height: "100%", marginTop: 16 }}
            dataSource={listingData}
            columns={datasource?.COLUMN?.map((item, key) => {
                return {
                    title: item,
                    ellipsis: {
                        showTitle: false,
                    },
                    dataIndex: item,
                    key: key,
                    showSorterTooltip: { target: "full-header" },
                    filterSearch: true,
                    filterIcon: (filtered) => (
                        <SearchOutlined
                            style={{
                                color: filtered
                                    ? "var(--primary-color)"
                                    : undefined,
                            }}
                        />
                    ),
                    filterDropdown: ({
                        setSelectedKeys,
                        selectedKeys,
                        confirm,
                        clearFilters,
                        close,
                    }) => (
                        <div
                            style={{ padding: 8 }}
                            onKeyDown={(e) => e.stopPropagation()}
                        >
                            <Input
                                ref={searchInput}
                                placeholder={`Search ${item}`}
                                value={selectedKeys[0]}
                                onChange={(e) =>
                                    setSelectedKeys(
                                        e.target.value ? [e.target.value] : []
                                    )
                                }
                                onPressEnter={() =>
                                    handleSearch(selectedKeys, confirm, item)
                                }
                                style={{
                                    marginBottom: 8,
                                    display: "block",
                                }}
                            />
                            <Space>
                                <Button
                                    type="primary"
                                    onClick={() =>
                                        handleSearch(
                                            selectedKeys,
                                            confirm,
                                            item
                                        )
                                    }
                                    icon={<SearchOutlined />}
                                    size="small"
                                    style={{ width: 90 }}
                                >
                                    Search
                                </Button>
                                <Button
                                    onClick={() =>
                                        clearFilters &&
                                        handleReset(clearFilters)
                                    }
                                    size="small"
                                    style={{ width: 90 }}
                                >
                                    Reset
                                </Button>
                                {/* <Button
                                    type="link"
                                    size="small"
                                    onClick={() => {
                                        confirm({
                                            closeDropdown: false,
                                        })
                                    }}
                                >
                                    Filter
                                </Button>
                                <Button
                                    type="link"
                                    size="small"
                                    onClick={() => {
                                        close()
                                    }}
                                >
                                    close
                                </Button> */}
                            </Space>
                        </div>
                    ),
                    filterDropdownProps: {
                        onOpenChange(open) {
                            if (open) {
                                setTimeout(() => {
                                    var _a
                                    return (_a = searchInput.current) ===
                                        null || _a === void 0
                                        ? void 0
                                        : _a.select()
                                }, 100)
                            }
                        },
                        placement: "bottom",
                    },
                    sorter: (a, b) => a[item].length - b[item].length,
                    onFilter: (value, record) =>
                        record[item]
                            .toString()
                            .toLowerCase()
                            .includes(value.toLowerCase()),
                    ...(item == "Code"
                        ? {
                              render: (_, r) => (
                                  <Button
                                      type="link"
                                      className="btn-link"
                                      onClick={() =>
                                          history.push(
                                              paramsEncrypt(
                                                  `${PATH_TO_SETTING}/${tabKey.toLowerCase()}.edit/:${
                                                      r[item]
                                                  }`
                                              )
                                          )
                                      }
                                  >
                                      {r[item]}
                                  </Button>
                              ),
                          }
                        : {}),
                }
            })}
        />
    )
}

export default SettingListingTable
