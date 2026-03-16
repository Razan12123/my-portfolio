
const Footer = ({Copyright,footerPara,socialMediaIcons}) => {
  return (
    <footer>
      <div className="border-t-1 border-light-dray w-full flex justify-between flex-wrap !pt-[25px] !mt-[90px] !mb-[30px]">
        <p>{Copyright}</p>
        <p>{footerPara}</p>
        <div className="flex gap-2">
            {socialMediaIcons.map(icon=>{
            return <a href={icon.href}>{icon.icon}</a>
        })}
        </div>
        </div>
    </footer>
  )
}

export default Footer