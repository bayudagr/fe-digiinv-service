import { useContext } from "react"
import { GuestContext } from "context/modules/guest/index"
import FormModal from "../../global/layout/FormModal"
import Control from "../../../lib/component/form/control"

const FormModalAdd = () => {
    const { openFormModalAdd, handleCloseFormModal, formInstance, formName } =
        useContext(GuestContext)

    return (
        <FormModal
            form={formInstance}
            name={formName}
            formType="add"
            open={openFormModalAdd}
            onCancel={() => handleCloseFormModal("add")}
            title="Tambah Data Tamu"
        >
            <Control type="text" name="GUEST_NAME" label="Nama Tamu" />
            <Control type="text" name="PHONE" label="Whatsapp" />
            <Control type="text" name="GUEST_FROM" label="Tamu Dari" />
        </FormModal>
    )
}

export default FormModalAdd
