import { useContext, useEffect, useRef, useState } from "react";
import { FaMoon } from "react-icons/fa";
import { IoSunny } from "react-icons/io5";
import { FaAlignJustify } from "react-icons/fa";
const Nav = ({name,navItems,setMode,mode,activeSection}) => {
const[showMenu,setShowMenu]=useState(false)
  return (
    <nav className="flex justify-between items-center sticky top-0" > 
        <p className="text-2xl font-semibold">{name}</p>
        {showMenu?<ul className= "z-1000 flex flex-col gap-6 absolute top-16 right-10 " >
          {navItems.map(navItem =>{
            return <li>{navItem}</li>
          })}
          <div>
         {mode=="true"?<FaMoon  onClick={()=>{setMode("false"),localStorage.setItem('mode',"false")}}/>:
          <IoSunny onClick={()=>{setMode("true"),localStorage.setItem('mode',"true")}}/>}
       </div >
        </ul>
        :  <>
               <ul className=" hidden lg:flex gap-6" >
          {navItems.map(navItem =>{
            return activeSection==navItem?<li><a href={navItem} className="text-blue">{navItem}</a> </li>:<li><a href={navItem}>{navItem}</a> </li>
          })}
        </ul>
        
       <div>
         {mode=="true"?<FaMoon className="hidden lg:block " onClick={()=>{setMode("false"),localStorage.setItem('mode',"false")}}/>:
          <IoSunny className="hidden lg:block "onClick={()=>{setMode("true"),localStorage.setItem('mode',"true")}}/>}
       </div >
        </>}

        <FaAlignJustify className="relative lg:hidden"  onClick={()=>{setShowMenu(!showMenu)}}/>

    </nav>
  )
}

export default Nav
