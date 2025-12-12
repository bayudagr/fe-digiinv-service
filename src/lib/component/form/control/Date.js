import React from "react"
import { Form, DatePicker } from "antd"

function Date({
    nameForm,
    customClass,
    name,
    customClassLabel,
    rules = [],
    label,
    styleLabel,
    styleInput,
    joinTo,
    indexJoin,
    delimiterJoin,
    typeData,
    isField,
    formItemObj,
    onChangeSelf,
    disableReduxOnChange = false,
    ...rest
}) {
    /* Get obj input from redux */
    const requiredRulesIdx = rules?.findIndex((item) =>
        Object.keys(item).includes("required")
    )
    const errLabel =
        label !== undefined ? label : name !== undefined ? name : "Field"
    const LabelisRequired = "Is Required"
    const errorMessage = `${errLabel} ${LabelisRequired}`

    const modifyRequiredRules = [...rules]
    if (requiredRulesIdx !== undefined && requiredRulesIdx !== -1) {
        let tempRequiredRules = { ...modifyRequiredRules[requiredRulesIdx] }
        tempRequiredRules = {
            ...tempRequiredRules,
            message: tempRequiredRules?.message || errorMessage,
        }
        modifyRequiredRules[requiredRulesIdx] = { ...tempRequiredRules }
    }

    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            className={customClassLabel}
            rules={modifyRequiredRules}
            style={styleLabel}
            {...isField}
        >
            <DatePicker
                {...rest}
                label={label}
                className={customClass}
                style={styleInput}

                // getPopupContainer={getPopupContainer}
            />
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Date))
