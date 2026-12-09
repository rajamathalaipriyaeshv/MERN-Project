import axios from "axios"
const API = axios.create({
    baseURL : "https://mern-project-41ec.vercel.app"
})

export default API