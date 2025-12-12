import React from "react";
import { Form, Input } from "antd"

const TxtA = ({ 
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    layoutForm = 'horizontal',
    ...rest
}) => {
    const { TextArea } = Input;

    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            style={styleLabel}
            layout={layoutForm}
        >
            <TextArea
                {...rest}
                style={styleInput}
                // value={objInput?.name}
            />
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(TxtA));