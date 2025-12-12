import Bio from "./bio/Bio"
import Event from "./event/Event"
import Gallery from "./gallery/Gallery"

const Index = () => {
    return (
        <div className="invtee-content-wrapper">
            <div className="invtee-content-overlay" />
            <Bio />
            <Event />
            <Gallery />
        </div>
    )
}

export default Index
