import { projects } from "./data.js";
import ProjectCard from "./ProjectCard"

const Projects = ({para,title,btn,span}) => {
  
  return (
   <div className=" !mb-[50px]">
    <div className=" flex justify-between !mt-[50px] !mb-[50px]">
        <div className="w-[35%]">
            <p className="text-blue">{para}</p>
        <h1 className="font-semibold text-[40px]">{title}<span className="text-blue font-semibold text-[40px]">{span}</span></h1>
        </div>
        <button className="bg-blue text-text-light w-[163px] h-[50px] rounded-[8px]"><a href="www.github.com">{btn}</a></button>
    </div>
   <div className="flex gap-4 justify-center items-center flex-wrap ">
    {projects.map((project)=>{
        return(
                 <ProjectCard id={project.id} title={project.title} para={project.languades} img={project.img} card={true} width="!w-[32%]" />
            
        )
    })}
    </div>
   </div>
  )
}

export default Projects