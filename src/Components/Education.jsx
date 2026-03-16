import { GoArrowUp } from "react-icons/go";
import Shape from "./Shape";
const Education = ({subTitle,title}) => {
    const experiences=[{name:"Experince Designer",
        explain:"Lorem ipsum dolor sit amet,consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales "},
        {name:"Frontend Developer",
        explain:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales "},
        {name:"Experince Designer",
        explain:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales "},
        {name:"Frontend Developer",
        explain:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis lacus nunc, posuere in justo vulputate, bibendum sodales "}
    ]
    const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};
  return (
    <div className="relative">
        <p className="text-[20px] font-medium text-[blue] text-center">{subTitle}</p>
        <h1 className="text-[40px] font-semibold text-center">{title}</h1>
        <div className="flex flex-wrap justify-between !mt-[70px]">
            <Shape width="w-[38px]" height="h-[38px]" bgcolor="bg-[#7DE0EA]" rounded="rounded-[12px]" position="absolute" right="-right-[2%]" top="top-[24%]" rotate="rotate-45" />
             <Shape width="w-[26px]" height="h-[26px]" bgcolor="bg-[#0C96E2]" rounded="rounded-[50%]" position="absolute" right="-right-[3%]" top="top-[45%]" />
             <Shape width="w-[16px]" height="h-[16px]" bgcolor="bg-[#7B55EC]" rounded="rounded-[50%]" position="absolute" right="right-[10%]" top="top-[15%]" />

            {experiences.map((ex,index)=>{
            return(<div key={index} className="w-full sm:w-[40%] flex gap-6">
                <div className="relative flex flex-col items-center">
                    <div className="border-[1.5px] border-dashed h-full ">
                     </div>
                <div className="w-[20px] h-[20px] rounded-[50%] bg-[blue] absolute "></div>
                </div>
                <div className="flex flex-col !ml-6 !mt-6">
                    <h1 className="font-medium text-[25px]">{ex.name}</h1>
                    <p className="font-normal text-[#98A2B3]">{ex.explain}</p>
                </div>
            </div>)
            
         })}
                     <Shape width="w-[38px]" height="h-[38px]" bgcolor="bg-[#7DE0EA]" rounded="rounded-[12px]" position="absolute" right="right-[97%]" top="top-[113%]" rotate="rotate-45" />
             <Shape width="w-[26px]" height="h-[26px]" bgcolor="bg-[#0C96E2]" rounded="rounded-[50%]" position="absolute" right="right-[101%]" top="top-[95%]" />
             <Shape width="w-[16px]" height="h-[16px]" bgcolor="bg-[#7B55EC]" rounded="rounded-[50%]" position="absolute" right="right-[90%]" top="top-[125%]" />
        </div>
        <div className="w-[50px] h-[50px] bg-blue flex justify-center items-center rounded-[8px] absolute right-0  -bottom-[70px]">
            <GoArrowUp className="!text-text-light" onClick={scrollToTop} />
        </div>
    </div>
  )
}

export default Education