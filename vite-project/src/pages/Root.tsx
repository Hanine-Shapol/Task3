import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar/NavBar"
import type { itemsProps } from "../Interfaces"
import Footer from "../components/Footer/Footer"

const Root = () => {
  const NavItems: Array<itemsProps> = [
    { content: "Home", path: "/" },
    { content: "About", path: "/about" },
    { content: "Academics", path: "/academics" },
    { content: "Admissions", path: "/admissions" },
    { content: "Student Life", path: "/studentLife" },
    { content: "Contact", path: "/contact" },
  ]

  return (
    <>
      <NavBar logo="./assets/imgs/logoimg.png"
              list={NavItems} />
      <Outlet />
            <Footer logo="./assets/imgs/Logo.png"
              description='We believe in the power of play to foster creativity, problem-solving skills, and imagination'
              email='hello@littlelearners.com'
              phone ='+91 91813 23 2309' 
              Address='Somewhere in the World'/>
    </>
  )
}

export default Root