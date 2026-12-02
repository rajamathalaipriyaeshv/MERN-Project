import { Link, Outlet } from "react-router-dom"
import Adminnav from "../../components/adminnav"

function Admin(){
    return(

        <>
        <Adminnav/>
        <div className="w-fit mx-auto text-3xl my-5">ADMIN</div>
        <Outlet/>
        </>
    )
}

export default Admin