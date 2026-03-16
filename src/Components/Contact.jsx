import { SlPhone } from "react-icons/sl";
import { MdOutlineEmail } from "react-icons/md";
import { SlLocationPin } from "react-icons/sl";

export const Contact = ({para,title,span}) => {
    const contcats=[{icon:<SlPhone style={{color:"white", width:"20px",height:"28px" }}/> ,
        contcatType:"Call me",
        contcat:"+963930042361"
    },{icon:<MdOutlineEmail style={{color:"white", width:"20px",height:"28px" }} /> ,
        contcatType:"Email me",
        contcat:"razan2000@gmail.com"
    },{icon:<SlLocationPin style={{color:"white", width:"20px",height:"28px" }} /> ,
        contcatType:"Address",
        contcat:"Tartous"
    }
]
const inputsContact=[{
    type:"text",
    placeholder:"Full name"
},{
    type:"email",
    placeholder:"Your email"
},{
    type:"number",
    placeholder:"Phone number"
}]
  return (
    <div>
        <p className="text-[20px] font-medium text-blue">{para}</p>
        <p className="font-semibold text-[40px]">{title}{span}</p>
        <div className="flex flex-col sm:flex-row gap-7 !mt-[30px]">
            <div className="flex flex-col gap-3 w-full sm:w-[50%]">
                {contcats.map((contact,index)=>{
                return(
                    <div key={index} className="flex gap-[10px] w-[90%] ">
                        <div className="w-[61px] h-[56px] bg-blue rounded-[8px] flex justify-center items-center">
                             {contact.icon}
                        </div>
                        <div>
                            <p className="text-[#92929D]">{contact.contcatType}</p>
                            <p className="font-medium">{contact.contcat}</p>
                        </div>
                    </div>
                )
            })}
            </div>
            <div className="flex flex-col w-full sm:w-[50%]">
                 <div className="flex flex-wrap gap-3">
                {inputsContact.map((input,index)=>{
                    return(
                       
                        input.type != "number"?
                        <input className="w-[40%] border-1 !mb-[24px] !pt-[16px] !pb-[16px] !pl-[16px] inline-block border-light-dray rounded-[8px]" type={input.type} placeholder={input.placeholder} />
                        :<input className=" border-1 border-light-dray !mb-[24px] !pt-[16px] !pb-[16px] !pl-[16px] rounded-[8px]" type={input.type} placeholder={input.placeholder} />
                        
                    )
                })}
                </div>
                <textarea className="w-[100%] min-h-[170px] !mb-[24px] !pt-[16px] !pb-[16px] !pl-[16px] border-1 border-light-dray rounded-[8px]" placeholder="Message" name="" id=""></textarea>
                <button className="w-[200px] h-[50px] bg-blue text-white rounded-[8px]">Send Message</button>
            </div>
            
        </div>
    </div>
  )
}
