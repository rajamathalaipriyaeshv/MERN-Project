import { Link, Outlet } from "react-router-dom"
import Adminnav from "../../components/adminnav"

function Admin(){
    return(

        <>
        <Adminnav/>
        <Outlet/>
        </>
    )
}

export default Admin