import "./App.css"
import { createContext, useEffect, useState } from "react";
import Footer from "./Components/Footer/Footer";
import { RiFacebookCircleFill } from "react-icons/ri";
import { AiFillTwitterCircle } from "react-icons/ai";
import { TbBrandLinkedinFilled } from "react-icons/tb";
import { FaInstagramSquare } from "react-icons/fa";
import Nav from "./Components/Nav/Nav";
import Home from "./Pages/home";
import { Routes, Route } from "react-router-dom";
import ProjectDetails from "./Pages/ProjectDetails";

function App() {
  // items of navbar
const navItems=["About me","Education","Projects","Contact"];
const[mode,setMode]=useState(localStorage.getItem('mode')||"true")
const socialMediaIcons=[{icon:<RiFacebookCircleFill className="text-blue" />, href:"https://www.facebook.com/share/19L9Eo5MfC/"},{icon:<AiFillTwitterCircle className="text-blue" />,href:""},
{icon:<TbBrandLinkedinFilled className="text-blue" />,href:""},{icon:<FaInstagramSquare  className="text-blue" />,href:""}]
const [activeSection, setActiveSection] = useState("About me");
useEffect(() => {

  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }

      });
    },
    {
      threshold: 0.2
    }
  );

  sections.forEach((section) => observer.observe(section));

}, []);
return (
    <div style={{padding:40}} className={` ${mode =="true" ? "text-text-dark" : "bg-bg-dark text-text-light"}`}  >
         { <Nav name="Razan" navItems={navItems}  setMode={setMode} mode={mode} activeSection={activeSection} /> }
    <Routes>

      <Route path="/" element={<Home mode={mode} />} />

      <Route path="/project-details/:id" element={<ProjectDetails />} />

    </Routes>
         
        { <Footer Copyright="@ 2024. All Rights Reserved" footerPara="Develpoment by Lorina" socialMediaIcons={socialMediaIcons} /> }
    </div>
  )
}

export default App
