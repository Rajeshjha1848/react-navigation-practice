import React from 'react' // Importing React library to use React features
import { useParams } from 'react-router-dom' 
// Importing useParams hook from react-router-dom to get URL parameters

const Params = () => { 
    const { id } = useParams(); 
    // Destructuring 'id' parameter from the URL using useParams hook

    return (
        <>
            {/* React Fragment to wrap multiple elements without adding extra DOM node */}
            
            <div>
                Params : {id} 
                {/* Displaying the value of 'id' parameter from the URL */}
            </div>
        </>
    )
}

export default Params 
// Exporting Params component to use it in other files
