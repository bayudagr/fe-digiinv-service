import { useContext, useEffect, useState } from "react"
import FormModal from "../../global/layout/FormModal"
import { GuestContext } from "context/modules/guest/index"
import { Skeleton } from "antd"
import Control from "../../../lib/component/form/control"

const FormModalEdit = () => {
    const {
        selectedGuestId,
        openFormModalEdit,
        handleCloseFormModal,
        formInstance,
        formName,
    } = useContext(GuestContext)
    const [dataGuest, setDataGuest] = useState({})
    const [isLoading, setIsLoading] = useState(true)

    const fetchDataGuest = (guestId) => {
        const data = {
            GUEST_ID: guestId,
            GUEST_NAME: "Brian Willis",
            PHONE: "085343413513",
            GUEST_FROM: "Fulan",
        }

        setDataGuest(data)
        formInstance.setFieldsValue(dataGuest)
        setIsLoading(false)
    }

    useEffect(() => {
        fetchDataGuest(selectedGuestId)
    }, [selectedGuestId])
    return (
        <>
            {isLoading ? (
                <Skeleton />
            ) : (
                <FormModal
                    form={formInstance}
                    name={formName}
                    formType="edit"
                    open={openFormModalEdit}
                    onCancel={() => handleCloseFormModal("edit")}
                    title="Edit Data Tamu"
                    // formObj={{
                    //     initialValues: dataGuest,
                    // }}
                >
                    <Control type="text" name="GUEST_NAME" label="Nama Tamu" />
                    <Control type="text" name="PHONE" label="Whatsapp" />
                    <Control type="text" name="GUEST_FROM" label="Tamu Dari" />
                </FormModal>
            )}
        </>
    )
}

export default FormModalEdit
