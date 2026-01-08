import { useState } from "react"
import Button from "./Button"
import withHoc from "./WithHoc"


const TableFan = withHoc(Button)

const CeelingFan = () => {
    const [update,setUpdate] = useState(false)
    const click = () => {
        setUpdate(!update)
    }
  return (
    <>
    <div>
        <h2>{update?"Fan On":"Fan Off"}</h2>
        <Button clicked= {click} pass="Cieeling Fan"/>


      <TableFan   pass="Table Fan"  clicked= {click}  />
    </div>
    </>
  )
}

export default CeelingFan ;

