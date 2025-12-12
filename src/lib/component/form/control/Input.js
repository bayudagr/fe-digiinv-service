import React from "react"
import { Form, Input } from "antd"

const Inp = ({
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    inputPassword = false,
    ...rest
}) => {
    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            style={styleLabel}
        >
            {!inputPassword ? (
                <Input {...rest} style={styleInput} />
            ) : (
                <Input.Password {...rest} style={styleInput} />
            )}
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Inp))
