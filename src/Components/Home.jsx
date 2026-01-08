import React from 'react' // Importing React library to use React features
import { useNavigate } from 'react-router-dom' // Importing useNavigate hook from react-router-dom for programmatic navigation

const Home = () => { 
    const Navigate = useNavigate(); // Creating a navigation function using useNavigate hook

    return (
        <div>
            {/* Main container for the Home page content */}

            <div>
                Home page {/* Displaying text "Home page" */}
            </div>

            {/* Button to navigate to About page */}
            <button onClick={() => Navigate("/about")}>About</button>

            {/* Button to navigate to Dashboard page */}
            <button onClick={() => Navigate("/dashboard")}>Dashboard</button>
        </div>
    )
}

export default Home // Exporting Home component to use it in other files
