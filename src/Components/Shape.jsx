
const Shape = ({width,bgcolor,rounded,height,position,right,top,rotate}) => {
  return (
    <div className={`${width} ${height} ${bgcolor} ${rounded} ${position} ${right} ${top} ${rotate}`}>

    </div>
  )
}

export default Shape