import moment from "moment"

export const getAbsoluteTime = (dateTimeTo) => {
    const diffSeconds = moment(dateTimeTo).diff(moment(), "seconds")
    const timeLater = Date.now() + diffSeconds * 1000

    return timeLater
}
