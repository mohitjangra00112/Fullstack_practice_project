import axios from 'axios';
import Cookies from "js-cookie";



const axiosInstance = axios.create({
    baseURL:import.meta.env.VITE_BASEURL,
    // headers:{
    //     'Content-Type':'application/json'   // comment for multer , for multer donot manually set content-type
    // }
})



// attach JWT token from cookie to every request

axiosInstance.interceptors.request.use((config)=>{
 const token = Cookies.get("token");
 if(token){
    config.headers.Authorization = `Bearer ${token}`;
    console.log(token);
 }
 return config;
} , (err)=>{
         error => Promise.reject(error)    // understand later
})


export default axiosInstance;