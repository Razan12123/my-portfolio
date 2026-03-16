import React from 'react'

const Box = ({title,para,btn,goToContact}) => {

  return (
    <>
    <div className='w-full h-[375px] bg-[blue] rounded-4xl !mt-[165px] relative'>
        <div className='w-full h-[375px] bg-burple rounded-4xl rotate-[0.0343rad]
         absolute top-0 left-0 z-10 flex justify-evenly items-center'>
            <div className='w-[49.8460%] '>
                <p className='font-semibold text-2xl sm:text-5xl text-text-light'>{title}</p>
                <p className='text-[10px] sm:text-[20px] text-text-light !mt-[10px]'>{para}</p>
            </div>
            <button className=' w-fit !p-2 sm:w-[13%] h-[50px] bg-blue text-text-light rounded-[6px]' 
            onClick={goToContact}>{btn}</button>
        </div>
    </div>
    </>
  )
}

export default Box