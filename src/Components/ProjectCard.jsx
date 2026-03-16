import { useRef, useState } from "react";
import { LuCircleArrowOutUpRight } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { BsArrowsFullscreen } from "react-icons/bs";
import html2canvas from "html2canvas";
const ProjectCard = ({id,title,para,img,card,project,width,trans,rightdec}) => {
  const navigate = useNavigate();
  const gotodetails=(id)=>{
    navigate(`/project-details/${id}`);
  }
const imageRef = useRef(null);
const [hover,setHover] = useState(false);
const captureImage = async () => {
 const canvas = await html2canvas(imageRef.current);

  const image = canvas.toDataURL("image/png");

  const link = document.createElement("a");
  link.href = image;
  link.download = "project.png";
  link.click();
};
  return (
    <>
      {card?
      <div className={` shrink-0 ${width}`} style={{  transform: rightdec
      ? `translateX(${-trans * 100}%)`
      : `translateX(-${trans * 100}%)` }}>
        <img src={img} alt="project image"  className="w-full h-[220px] !mb-6"/>
        <div   className="flex justify-between w-full relative">
            <div >
               <h2 className="!mb-[15px]">{title}</h2>
               <p>{para}</p>
            </div>
            <LuCircleArrowOutUpRight className="absolute bottom-1 right-1 w-[35px] h-[35px] text-blue" 
            onClick={()=>{gotodetails(id)}}/>
        </div>

    </div>:
    <div className="flex gap-7 flex-wrap md:flex-nowrap border-b border-dashed border-[#D3D5D6] !mt-12.5 !pb-12.5 relative" >
      <div ref={imageRef} onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
        className="w-[100%] relative ">
          <img src={project.img } className="w-[100%] lg:h-[75%] lg:w-[75%] h-[100%]"/>
         {hover && <button onClick={captureImage} className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 "><BsArrowsFullscreen className="z-20 w-[50px] h-[50px]" /></button>}
      </div>
      <div>
        <h3 className="font-semibold text-[28px]">{project.title}</h3>
        <p className="font-medium text-[#A6A6A6] text-[14px]">{project.date}</p>
        <p className="text-[18px]">{project.explain}</p>
        <p className="font-medium text-[18px]">{project.languades}</p>
        <p className="font-medium text-[18px]">{project.frameWork}</p>
        <p className="font-medium text-[18px]">{project.Libraries}</p>
        <button className="bg-blue text-text-light rounded-[20px] !p-3"><a href={project.GithubRepo}></a>Github Repo</button>
      </div>
        <div className="w-5.5 h-5.5 rounded-[50%] border border-solid flex justify-center items-center absolute -bottom-2.75 left-[50%]  z-89">
            <div className="w-4 h-4 rounded-[50%] border border-solid flex justify-center items-center ">
                <div className="w-1 h-1 rounded-[50%] border border-solid bg-black "></div>
            </div>
        </div>
    </div>
    }
    </>
  )
}

export default ProjectCard