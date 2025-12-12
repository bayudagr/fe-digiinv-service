import React, { useState, useEffect } from "react"

/* Import Actions */
import { Form, Checkbox } from "antd"

function Cbx({
    name,
    nameForm,
    placeholder,
    listOptions,
    customClass,
    type,
    joinTo,
    indexJoin,
    delimiterJoin,
    customClassLabel,
    rules = [],
    label,
    styleLabel,
    styleInput,
    typeData,
    isField,
    formItemObj,
    customRender,
    isSingleCheckbox,
    uncheckedSingleCheckboxValue = null,
    disableReduxOnChange = false,
    ...rest
}) {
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

    const [updateListOptions, setUpdateListOptions] = useState([])

    useEffect(() => {
        const objListOptions = ["value", "label", "VALUE", "LABEL"]
        if (
            listOptions &&
            listOptions?.length &&
            objListOptions?.includes(Object.keys(listOptions?.[0])?.[0])
        ) {
            list()
        } else {
            setUpdateListOptions(listOptions)
        }
    }, [listOptions])

    const lowerCaseObj = (obj) => {
        let key
        const keys = Object.keys(obj)
        let n = keys.length
        const newobj = {}
        while (n--) {
            key = keys[n]
            newobj[key.toLowerCase()] = obj[key]
        }
        return newobj
    }

    const list = () => {
        const updateList = []
        for (let i = 0; i < listOptions.length; i++) {
            updateList.push(lowerCaseObj(listOptions[i]))
        }

        setUpdateListOptions(updateList)
    }

    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            className={customClassLabel}
            rules={modifyRequiredRules}
            style={styleLabel}
            valuePropName={isSingleCheckbox && "checked"}
            {...isField}
        >
            {isSingleCheckbox ? (
                <Checkbox
                    {...rest}
                    options={
                        customRender === undefined ? updateListOptions : []
                    }
                    className={customClass}
                    style={styleInput}
                >
                    {customRender !== undefined
                        ? customRender(updateListOptions)
                        : listOptions[0].label || listOptions[0].LABEL || null}
                </Checkbox>
            ) : (
                <Checkbox.Group
                    {...rest}
                    options={
                        customRender === undefined ? updateListOptions : []
                    }
                    className={customClass}
                    style={styleInput}
                >
                    {customRender !== undefined
                        ? customRender(updateListOptions)
                        : ""}
                </Checkbox.Group>
            )}
        </Form.Item>
    )
}

export default React.memo(Cbx)
