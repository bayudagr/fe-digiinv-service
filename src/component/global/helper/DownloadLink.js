import { Button } from "antd"
import React from "react"

export const DownloadLink = ({ children, url, fileName, buttonProps }) => {
    const handleDownload = () => {
        fetch(url)
            .then((response) => response.blob())
            .then((blob) => {
                const mimeType = blob.type.split("/")
                const url = window.URL.createObjectURL(new Blob([blob]))
                const link = document.createElement("a")
                link.href = url
                link.download = fileName
                    ? `${fileName}.${mimeType[1]}`
                    : "downloaded-file"
                document.body.appendChild(link)

                link.click()

                document.body.removeChild(link)
                window.URL.revokeObjectURL(url)
            })
            .catch((error) => {
                console.error("Error fetching the file:", error)
            })
    }

    return (
        <div align="center">
            <Button onClick={handleDownload} variant="link" {...buttonProps}>
                {children}
            </Button>
        </div>
    )
}
