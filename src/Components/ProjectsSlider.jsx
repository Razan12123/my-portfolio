import { MdKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { projects } from "../Components/data";
import ProjectCard from "./ProjectCard";
import {  useState } from "react";
const ProjectsSlider = ({para,title,span}) => {
    const[group,setGroup]=useState(0)
    const right = () => {
  if (group + 3 >= projects.length) {
    setGroup(0)
  } else {
    setGroup(prev => prev + 3)
  }
}
const left = () => {
  if (group === 0) {
    const lastGroup = Math.floor((projects.length - 1) / 3) * 3
    setGroup(lastGroup)
  } else {
    setGroup(prev => prev - 3)
  }
}

  return (
    <div className="!mt-10   ">
        <div className="flex justify-between relative"> 
            <div>
                <p className="font-medium text-blue text-[20px]">{para}</p>
                <h3 className="font-semibold text-[40px]">{title} <span className="font-semibold text-[40px] text-blue">{span}</span> </h3>
            </div>
        <div className=" flex gap-3 absolute bottom-0 right-0" >
            <div className="!w-[35px] h-[35px] rounded-[50%] border border-blue text-blue flex justify-center items-center " 
            ><MdKeyboardArrowLeft onClick={()=>{left()}}/></div>
            <div className="!w-[35px] h-[35px] rounded-[50%] text-text-light bg-blue flex justify-center items-center"
            ><MdKeyboardArrowRight onClick={()=>{right()}} /></div>
        </div>
        </div>
    <div className=" !mt-[50px]">
        <div className="flex gap-6  " >
            {projects.slice(group, group + 3).map(project =>{
                      return(
                 <ProjectCard  id={project.id} title={project.title} para={project.languades}
                  img={project.img} card={true} width="!w-[32%]"  />
            )                             
            })}
        </div>
    </div>
    </div>
  )
}



export default ProjectsSlider