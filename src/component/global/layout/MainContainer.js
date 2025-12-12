import styled from "styled-components"

const ContainerStyle = {
    height: "100vh",
    overflow: "hidden",
    position: "relative",
}

const MainContainer = ({ children, ...props }) => {
    return (
        <div style={ContainerStyle} {...props}>
            {children}
        </div>
    )
}

export default MainContainer
