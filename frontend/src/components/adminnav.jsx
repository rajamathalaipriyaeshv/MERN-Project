import { Link } from "react-router-dom";

function Adminnav(){
    return(
        <nav className="flex flex-row justify-evenly mt-5 bg-neutral-300 text-lg py-2 mx-5 rounded-lg font-bold">
            <Link to="dash" className="hover:underline">Dashboard</Link>
            <Link to="userdetails" className="hover:underline">User Detail</Link>
            <Link to="setting" className="hover:underline">Settings</Link>
        </nav>
    )
}

export default Adminnav