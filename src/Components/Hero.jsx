import { useRef } from "react"
import Shape from "./Shape"

const Hero = ({mode,para}) => {
    const cv=useRef(null)
    const downloadcv=()=>{
        console.log(":;;;")       
    }
    
  return (
    <div
  className={`flex justify-between flex-wrap relative min-h-screen
    ${mode=="true" ? "bg-[radial-gradient(circle_at_20%_40%,#D798E1_0%,#AED3FF_5%,#C9D4EF_10%,#ffffff_20%)]" :
         "bg-[radial-gradient(circle_at_20%_40%,#D798E1_0%,#AED3FF_5%,#C9D4EF_10%,#1B2431_20%)]"}
    sm:justify-center gap-4
    border-b border-dashed border-[#D3D5D6]
    !mt-12.5 !pb-12.5`}
>
        <img src="/Vector1.png" alt="" className="absolute top-[30%] z-5" />
        <img src="/Vector3.png" alt="" className="absolute top-[40%] z-5" />
        <div className="w-161.25  ">
            <p className="text-[30px] md:text-[55px] font-bold"><span className="font-normal">HEY!</span> I’m Laura, Frontend Developer</p>
            <p className="text-lg w-[57.3643%]">{para}</p>
        <button onClick={() => cv.current.click()}
         className={`w-38.75 h-12.5 z-1566 relative ${mode == "true" ? "bg-white" : "bg-[#0C96E299]"}`}>
          Download Cv
        </button>
            <input type="file" ref={cv} className="hidden" />        
        </div>
        <div className="w-105 h-97.75 z-10 ">
            <div className="  h-full rounded-[50%] bg-[#DFE1FA] flex items-center justify-center relative ">
                <img src="/image.png" alt="my picture"  className=" w-[80%] h-[80%] mix-blend-multiply rounded-[50%]"/>
                <Shape width="w-[38px]" height="h-[38px]" bgcolor="bg-[#0C96E2]" rounded="rounded-[12px]" position="absolute" right="right-[0px]" top="top-[23%]" />
                <Shape width="w-[38px]" height="h-[38px]" bgcolor="bg-[#583FBC]" rounded="rounded-[12px]" position="absolute" right="right-[85%]" top="top-[0px]" />
                <Shape width="w-[20px]" height="h-[20px]" bgcolor="bg-[#0C96E2]" rounded="rounded-[50%]" position="absolute" right="right-[3%]" top="top-[50%]" />
                <Shape width="w-[12px]" height="h-[12px]" bgcolor="bg-[#7B55EC]" rounded="rounded-[50%]" position="absolute" right="right-[12%]" top="top-[10%]" />
                <Shape width="w-[9px]" height="h-[9px]" bgcolor="bg-[#7B55EC]" rounded="rounded-[50%]" position="absolute" right="right-[100%]" top="top-[90%]" />

            </div>
        </div>
        <div className="w-5.5 h-5.5 rounded-[50%] border border-solid flex justify-center items-center absolute -bottom-2.75 z-89">
            <div className="w-4 h-4 rounded-[50%] border border-solid flex justify-center items-center ">
                <div className="w-1 h-1 rounded-[50%] border border-solid bg-black "></div>
            </div>
        </div>
    </div>
  )
}

export default Hero 