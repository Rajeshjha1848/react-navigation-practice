// Import React library
import React from 'react'

// Import useNavigate hook from react-router-dom
// useNavigate is used for programmatic navigation
import { useNavigate } from 'react-router-dom'

const About = () => {

    // Create a navigate function using useNavigate hook
    // This function helps us change routes without reloading the page
    const Navigate = useNavigate();

    // This function is called when the "Go to Dashboard" button is clicked
    // It navigates the user to the "/dashboard" route
    function handleClick() {
        Navigate("/dashboard");
    }

    return (
        <>
            {/* This displays the About page heading */}
            <div>About Page</div>

            {/* Button to navigate back to the Home page */}
            {/* On click, it navigates to "/" */}
            <button onClick={() => Navigate("/")}>
                Back to Home
            </button>

            {/* Button to navigate to the Dashboard page */}
            {/* Calls the handleClick function on click */}
            <button onClick={handleClick}>
                Go to Dashboard
            </button>
        </>
    )
}

export default About
