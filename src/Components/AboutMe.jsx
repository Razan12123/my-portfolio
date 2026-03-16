
const AboutMe = ({title,subTitle}) => {
    const skills=["TTML5","CSS3","Javascript","React"]
  return (
    <div className="!mt-12.5 !pb-12.5 flex justify-center lg:justify-between  flex-wrap-reverse gap-8  ">
        <div className="w-[80%] md:w-[60%] lg:w-[40%] aspect-square  flex justify-center  items-center relative ">
            <div className="absolute w-[50%] aspect-[274/395]  rotate-[5.6742rad]  rounded-[50%] border border-gray-300 "></div>
            <div className="absolute  top-[7%]  w-[50%] aspect-[274/395] rotate-[5.6742rad] rounded-[50%] border border-gray-300 "></div>
            <div className="absolute  top-[20%] w-[50%] aspect-[274/395] rotate-[5.6742rad] rounded-[50%] border border-gray-300 "></div>
                <img src="/httml.png" alt="" className="absolute top-[27%] left-[15%] w-[40px] h-[40px] sm:w-[85px] sm:h-[85px]"  />
                <img src="/csss.png" alt="" className="absolute w-[40px] h-[40px] sm:w-[85px] sm:h-[85px] " />
                <img src="/reactt.png" alt="" className="absolute bottom-[28%] right-[14%] w-[40px] h-[40px] sm:w-[85px] sm:h-[85px] " />
                <img src="/gitthup.png" alt="" className="absolute top-[66%] right-[53%] w-[40px] h-[40px] sm:w-[85px] sm:h-[85px]" />
                <img src="/figgma.png" alt="" className=" absolute left-[55%] top-[18%] w-[40px] h-[40px] sm:w-[85px] sm:h-[85px] " />
        </div>
        <div className="w-[80%] md:w-[40%] lg:w-[40%] ">
            <p className="text-[40px] font-semibold">{title}</p>
            <p className="text-lg font-normal">{subTitle}</p>
            {skills.map((skill,index)=>{
                return (<div key={index}> 
                    <p className="font-semibold text-2xl">{skill}</p>
                    <input type="range" name="" id="" className="w-full"/>
                </div>)
            })}
        </div>

    </div>
  )
}

export default AboutMe