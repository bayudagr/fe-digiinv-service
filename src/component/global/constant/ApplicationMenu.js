import {
    TeamOutlined,
    UnorderedListOutlined,
    CommentOutlined,
} from "@ant-design/icons"
import { useTranslation } from "../../../lib/hook/useTranslation"
import ApplicationPath from "./ApplicationPath"

const ApplicationMenu = () => {
    const { PATH_TO_GUEST, PATH_TO_ATTENDANCE, PATH_TO_RSVP } = ApplicationPath
    const applicationMenu = [
        {
            key: "guest",
            path: PATH_TO_GUEST,
            icon: <TeamOutlined />,
            title: useTranslation("DataTamu", "Data Tamu"),
        },
        {
            key: "attendance",
            path: PATH_TO_ATTENDANCE,
            icon: <UnorderedListOutlined />,
            title: useTranslation("Kehadiran", "Kehadiran"),
        },
        {
            key: "rsvp",
            path: PATH_TO_RSVP,
            icon: <CommentOutlined />,
            title: useTranslation("Rsvp", "Rsvp"),
        },
    ]
    return applicationMenu
}

export default ApplicationMenu
