import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utilities/axiosInstance";
// npm install js-cookie   -->   for cookies 
import Cookies from "js-cookie"; 
export default function Login(){

        const {register , handleSubmit} = useForm();
           const navigate = useNavigate();   // initialize hook

    const onSubmit = async (data)=>{
          
        const res = await axiosInstance.post("/users/login" ,data);
        
     console.log(res);
     console.log(res.status);

     const token = res.data;

     console.log(token);
     Cookies.set("token", token , {expires:1});    // set cookies and expires in one day 

     if(res.status == 200){
        navigate("/dashboard");
     }

     }

    return(

        <>
        <div>
            <h5>Login Page</h5>
            <form onSubmit={handleSubmit(onSubmit)}>
               <input {...register("email")}  placeholder="Email"  />               
               <input {...register("password")} placeholder="password" />     
               <br/> 
               <button>Login</button>         
            </form>
        </div>
        </>
    )
}