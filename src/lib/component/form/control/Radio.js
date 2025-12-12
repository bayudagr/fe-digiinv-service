import React from "react"
import { Form, Radio } from "antd"

const Rdo = ({
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    buttonType,
    optionList = [],
    ...rest
}) => {
    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            style={styleLabel}
        >
            <Radio.Group
                {...rest}
                style={styleInput}
                options={optionList}
                optionType={buttonType ? "button" : ""}
                // value={objInput?.name}
            />
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Rdo))
