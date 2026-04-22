import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import Root from "./pages/Root"
import Home from "./pages/Home"
import About from "./pages/About"
import Academics from "./pages/Academics"
import Admissions from "./pages/Admissions"
import StudentLife from "./pages/StudentLife"
import Contact from "./pages/Contact"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "academics", element: <Academics /> },
      { path: "admissions", element: <Admissions /> },
      { path: "studentLife", element: <StudentLife /> },
      { path: "contact", element: <Contact /> },
    ],
  },
])

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
    // <NavBar  list={["Home" , "About Us" , "Academics" , "Admission" , "Student Life" , "Contact"]} />
    // <Home/>
    // <Footer logo="./assets/imgs/Logo.png" description='We believe in the power of play to foster creativity, problem-solving skills, and imagination'  email='hello@littlelearners.com'
    // phone ='+91 91813 23 2309' Address='Somewhere in the World'/>
