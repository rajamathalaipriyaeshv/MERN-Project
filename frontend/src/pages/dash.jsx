import { useEffect, useState } from "react"
import API from "../components/api"

function Dash(){
    const[userdata, setUserdata] = useState()
    useEffect(()=>{
        const getuser=async()=>{
            try{
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getuser",{
                    headers:{
                        Authorization: `Bearer ${token}`  
                    }
                })
                if(response.data.success === true){
                    setUserdata(response.data.data);
                }
                else{
                    console.log(response.data.message)
                }
            } 
            catch(error){
                console.log(error.response?.data?.message)
            }
        }
        getuser()
    },)

    return(
        <>  
            {/*<button onClick={display} className="self-center bg-gray-600 text-white rounded-sm px-2 py-1 hover:bg-gray-800 border border-slate-400">Submit</button>*/}
            <div>{userdata?._id}</div>
            <div>{userdata?.name}</div>
            <div>{userdata?.email}</div>
            <div>{userdata?.age}</div>
        </>
    )
}

export default Dash