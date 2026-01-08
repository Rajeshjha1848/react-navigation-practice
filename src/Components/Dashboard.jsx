// Import React library
import React from 'react'

// Import Outlet and useNavigate from react-router-dom
// Outlet is used to render child (nested) routes
// useNavigate is used for programmatic navigation
import { Outlet, useNavigate } from 'react-router-dom'

const Dashboard = () => {

    // Create a navigate function using useNavigate hook
    // This allows navigation without page reload
    const Navigate = useNavigate();

    return (
        <>
            {/* Dashboard page heading */}
            <div>Dashboard page</div>

            {/* Button to navigate back to the Home page */}
            {/* On click, it navigates to "/" */}
            <button onClick={() => Navigate("/")}>
                Back To Home
            </button>

            {/* 
              Outlet is a placeholder for nested routes.
              Child routes like:
              /dashboard/course
              /dashboard/moketest
              will be rendered here.
            */}
            <Outlet />
        </>
    )
}

export default Dashboard
