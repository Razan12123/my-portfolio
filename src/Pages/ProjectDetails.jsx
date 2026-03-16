import { useParams } from "react-router-dom"
import ProjectCard from "../Components/ProjectCard"
import { projects } from "../Components/data";
import ProjectsSlider from "../Components/ProjectsSlider";

const ProjectDetails = () => {

  const idpar  = useParams();
  const project = projects.find((p) => p.id == idpar.id);
  
  return (
    <div className="!mt-10">
      <ProjectCard card={false}  project={project} width="!w-[100vw]  md:!w-[40vw] lg!:w-[30vw]  "/>
      <ProjectsSlider para="Portfolio" title="The Best " span="Projects" />
    </div>
  )
}

export default ProjectDetails