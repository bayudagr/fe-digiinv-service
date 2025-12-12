import React from "react"
import { Form, Grid, Select } from "antd"

const { Option } = Select

const Slt = ({
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    buttonType,
    optionList = [],
    customClassLabel,
    modifyRequiredRules,
    rules = [],
    ...rest
}) => {
    const isRequired =
        rules?.filter((item) => item.required === true)?.length > 0
    const placeholder =
        rest.placeholder !== undefined
            ? rest.placeholder
            : isRequired
            ? "-- Select One --"
            : "Not Specify"
    const options = optionList?.map((val, i) => (
        <Option value={val?.VALUE} key={i}>
            {val?.LABEL}
        </Option>
    ))

    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            className={customClassLabel}
            rules={modifyRequiredRules}
            style={styleLabel}
        >
            <Select {...rest} style={styleInput} placeholder={placeholder}>
                {options}
            </Select>
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Slt))
