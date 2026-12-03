import { useEffect } from "react"
import { useState } from "react"
import API from "../../components/api"

function Userdetails(){
    const [userdata, setUserdata] = useState([])
    useEffect(()=>{
        const getuser = async()=>{
            try{
                const token = localStorage.getItem("token")
                const response = await API.get("/api/users/getusers",{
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
    },[])
    return(
        <>
            <h1 className="text-3xl w-max mx-auto">Admin Dashboard</h1>
            <table className="mt-10 w-180 mx-auto bg-slate-200 rounded-lg">
                <thead>
                    <tr>
                    <th className="border-2">S. No</th>
                    <th className="border-2">User ID</th>
                    <th className="border-2">Name</th>
                    <th className="border-2">Email</th>
                    <th className="border-2">Age</th>
                    </tr>
                </thead>
                <tbody className="border-2">
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td className="border-2 text-center">{index+1}</td>
                            <td className="border-2 text-center">{user._id}</td>
                            <td className="border-2 text-center">{user.name}</td>
                            <td className="border-2 text-center">{user.email}</td>
                            <td className="border-2 text-center">{user.age}</td>
                        </tr>
                    ))}
                </tbody>
            </table>


        </>
    )
}

export default Userdetails