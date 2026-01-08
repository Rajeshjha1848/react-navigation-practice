import React from 'react' // Importing React library to use React features
import '../Styles/Navbar.css' // Importing CSS file for Navbar styling
import { NavLink } from 'react-router-dom' // Importing NavLink from react-router-dom for navigation links

const Navbar = () => { 
  return (
    <div>
        {/* Main container for Navbar */}
        <div>
            <ul>
                {/* Unordered list to hold navigation links */}
                
                <li>
                    {/* NavLink for Home page */}
                    <NavLink 
                        to='/' 
                        className={({isActive}) => isActive ? "active-link" : ""} 
                        // Adds "active-link" class if this route is active, otherwise no class
                    >
                        Home {/* Text displayed for the link */}
                    </NavLink>
                </li>

                <li>
                    {/* NavLink for About page */}
                    <NavLink 
                        to='/about' 
                        className={({isActive}) => isActive ? "active-link" : ""}
                        // Adds "active-link" class if this route is active
                    >
                        About {/* Text displayed for the link */}
                    </NavLink>
                </li>

                <li>
                    {/* NavLink for Dashboard page */}
                    <NavLink 
                        to='/dashboard' 
                        className={({isActive}) => isActive ? "active-link" : ""}
                        // Adds "active-link" class if this route is active
                    >
                        Dashboard {/* Text displayed for the link */}
                    </NavLink>
                </li>

            </ul>
        </div>
    </div>
  )
}

export default Navbar // Exporting Navbar component to use it in other files
