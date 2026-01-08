import { useState } from "react"

const withHoc = (Myfan) => (props) => {


      const [tableupdate,setTableUpdate] = useState(false)
         const tableupdateclick = () => {
             setTableUpdate(!tableupdate)
         }

    return (<>
    
   <h2>{tableupdate?"Table Fan On":" Table Fan Off"}</h2>
    <Myfan {...props} clicked={tableupdateclick} />
    
    </>)
}
export default withHoc
