import './App.css'

// First, we import createBrowserRouter and RouterProvider
// from the react-router-dom library
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Import all the components that will be used in routes
import Home from "./Components/Home";
import About from "./Components/About";
import Dashboard from "./Components/Dashboard";
import Navbar from './Components/Navbar';
import Params from './Components/Params';
import Course from './Components/Course';
import MokeTest from './Components/Moketest';
import NotFound from './Components/NotFound';

// Here we create a router object using createBrowserRouter
// createBrowserRouter accepts an array of route objects
const router = createBrowserRouter([
  
  {
    // This route matches the root URL "/"
    path: "/",

    // element defines what should be rendered for this route
    // We wrap Navbar and Home inside a div
    // so that multiple components can be rendered together
    element: (
      <div>
        <Navbar />
        <Home />
      </div>
    )
  },

  {
    // This route matches "/about"
    path: "/about",

    // Navbar is kept common and About component is rendered
    element: (
      <div>
        <Navbar />
        <About />
      </div>
    )
  },

  {
    // This route matches "/dashboard"
    path: "/dashboard",

    // Dashboard page with a common Navbar
    element: (
      <div>
        <Navbar />
        <Dashboard />
      </div>
    ),

    // Nested routes under /dashboard
    // These routes will be accessed as:
    // /dashboard/course and /dashboard/moketest
    children: [
      {
        // Child route for courses
        path: "course",

        // Course component will be rendered
        element: (
          <div>
            <Course />
          </div>
        )
      },
      {
        // Child route for mock tests
        path: "moketest",

        // MockTest component will be rendered
        element: (
          <div>
            <MokeTest />
          </div>
        )
      }
    ]
  },

  {
    // Dynamic route
    // ":id" represents a URL parameter
    // Example: /student/101
    path: "student/:id",

    // Params component can read the id using useParams()
    element: (
      <div>
        <Navbar />
        <Params />
      </div>
    )
  },

  {
    // Wildcard route
    // This will match any undefined URL
    path: "*",

    // NotFound component will be shown for invalid routes
    element: (
      <div>
        <NotFound />
      </div>
    )
  }
]);

function App() {

  // RouterProvider makes the router available
  // to the entire application
  return (
    <RouterProvider router={router} />
  );
}

export default App;
