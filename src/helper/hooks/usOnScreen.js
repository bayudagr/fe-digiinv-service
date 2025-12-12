import { useState, useEffect, useRef } from "react"

// Options now allows passing the 'once' flag to control single vs. continuous observation
const useOnScreen = (options = { threshold: 0.1, observeOnce: false }) => {
    const ref = useRef()
    const [isIntersecting, setIntersecting] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            // 1. Always update the state based on the current intersection status
            setIntersecting(entry.isIntersecting)

            // 2. CHECK: If observeOnce is true AND we just intersected, stop observing.
            if (options.observeOnce && entry.isIntersecting) {
                observer.unobserve(ref.current)
            }
        }, options)

        if (ref.current) {
            observer.observe(ref.current)
        }

        // Cleanup: Disconnect the observer when the component unmounts
        return () => {
            observer.disconnect()
        }

        // Added options to dependencies to handle changes in threshold
    }, [options])

    // Returns the ref and the current status
    return [ref, isIntersecting]
}

export default useOnScreen
