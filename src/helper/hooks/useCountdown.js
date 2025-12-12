import { useState, useEffect } from "react"

// Target is an absolute timestamp (e.g., new Date().getTime() + 1000 * 60 * 60 * 24)
const useCountdown = (targetTime) => {
    const [timeLeft, setTimeLeft] = useState(targetTime - new Date().getTime())

    useEffect(() => {
        const interval = setInterval(() => {
            // Recalculate the difference every second
            setTimeLeft(targetTime - new Date().getTime())
        }, 1000)

        // Cleanup the interval when the component unmounts
        return () => clearInterval(interval)
    }, [targetTime])

    // Function to break down the milliseconds into components
    return getReturnValues(timeLeft)
}

// Helper function to perform the time math
const getReturnValues = (timeLeft) => {
    if (timeLeft <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    }

    // Calculate time components
    const seconds = Math.floor((timeLeft / 1000) % 60)
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60)
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24)
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24))

    return { days, hours, minutes, seconds }
}

export default useCountdown
