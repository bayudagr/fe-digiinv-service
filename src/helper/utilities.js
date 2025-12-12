import { notification, Typography, Modal, App } from "antd"
import { ExclamationCircleOutlined } from "@ant-design/icons"

const ShowNotif = ({
    type,
    title,
    subtitle,
    state,
    setState,
    props,
    forceAutoClose = false,
    autoClose = true,
    autoCloseSecond = 3,
    afterClose,
    resultData = { WARNINGS: [], LOGS: [], ERRORS: [] },
}) => {
    // if (lastKey) {
    //     notification.close(lastKey);
    // }

    const showDetails =
        resultData?.WARNINGS?.length > 0 ||
        resultData?.LOGS?.length > 0 ||
        resultData?.ERRORS?.length > 0
    const isAutoClose =
        (autoClose && !showDetails && type === "success") || forceAutoClose
    let isClosed = false

    const onClose = () => {
        if (!isClosed) {
            if (typeof afterClose === "function" && afterClose) {
                afterClose()
            }

            if (props && type !== "error") {
                // GobackHandler(props, { ...state, resultType: type });
            }

            if (setState) {
                setState((prevState) => ({
                    ...prevState,
                    isShowingResult: false,
                    isLoadingFormData: false,
                    isSubmitting: false,
                }))
            }

            isClosed = true
        }
    }

    // if (isAutoClose) {
    //     clearTimeout(onCloseTimeout);
    //     onCloseTimeout = window.setTimeout(() => {
    //         onClose();
    //     }, 500);
    // }

    notification?.[type]({
        key: `${type}-${subtitle}`,
        message: <Typography.Text strong>{title}</Typography.Text>,
        description: (
            <>
                <Typography.Text>{subtitle}</Typography.Text>

                {/* {isAutoClose && <NotificationDuration autoCloseSecond={autoCloseSecond} type={type} />} */}
            </>
        ),
        duration: isAutoClose ? autoCloseSecond + 0.1 : 0,
        className: `wpform-toast ${type}`,
        placement: "top",
        ...(!isAutoClose && {
            onClose: () => {
                onClose()
            },
        }),
    })

    // lastKey = `${type}-${subtitle}`;
    if (setState) {
        setState((prevState) => ({
            ...prevState,
            isShowingResult: false,
            isLoadingFormData: false,
            isSubmitting: false,
        }))
    }
}

const ShowConfirm = ({ title = "Confirm", message = "", onOk, onCancel }) => {
    Modal.confirm({
        title: title,
        icon: <ExclamationCircleOutlined />,
        content: message,
        ...(onOk && { onOk }),
        ...(onCancel && { onCancel }),
    })
}

export { ShowNotif, ShowConfirm }
