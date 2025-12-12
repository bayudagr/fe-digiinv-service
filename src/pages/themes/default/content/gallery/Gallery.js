import { Col, Image, Row } from "antd"

const GalleryWrapperBg = {
    background: `linear-gradient(180deg,rgba(255, 255, 255, 1) 40%, rgba(255, 255, 255, 0) 100%), url(${process.env.REACT_APP_ENDPOINT_LIB}invtee/demo/flowery-bg.jpg)`,
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
}

const Gallery = () => {
    const pictures = [
        "demo/beautiful-bride-white-wedding-dress-with-bouquet-veil.jpg",
        "demo/beautiful-couple-having-their-wedding-beach.jpg",
        "demo/bride-groom-having-their-wedding-beach.jpg",
        "demo/bride-groom-wedding-reception.jpg",
        "demo/groom-with-wedding-bouquet.jpg",
        "demo/handsome-guy-tuxedo-looking-away-standing.jpg",
        "demo/portrait-handsome-best-man.jpg",
    ]

    return (
        <div
            className="invtee-content-gallery-container"
            style={GalleryWrapperBg}
        >
            <div
                className="invtee-content-gallery-wrapper"
                style={{ columns: 2, padding: 24 }}
            >
                {pictures?.map((pic) => (
                    <div key={pic} style={{ marginBottom: 16 }}>
                        <Image
                            src={`${process.env.REACT_APP_ENDPOINT_LIB}invtee/${pic}`}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Gallery
