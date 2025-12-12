import styled from "styled-components"
import MainContainer from "./MainContainer"

const CoverLayoutStyle = {
    background: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.1)),
        url(${process.env.REACT_APP_ENDPOINT_LIB}invtee/demo/bride-groom-wedding-reception.jpg)`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
}

const BaseLayout = ({ children }) => {
    return (
        <div className="invtee-base-layout">
            <div className="invtee-cover-layout" style={CoverLayoutStyle} />
            <div className="invtee-main-layout">
                <MainContainer>{children}</MainContainer>
            </div>
        </div>
    )
}

export default BaseLayout
