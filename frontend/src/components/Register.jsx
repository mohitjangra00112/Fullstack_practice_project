import { useForm } from "react-hook-form"
import axiosInstance from "../utilities/axiosInstance"
import { useNavigate } from "react-router-dom";

export default function Register(){

   const  {register , handleSubmit} =  useForm();
           const navigate = useNavigate();   // initialize hook

   
   const onSubmit = async(data)=>{
       let res = await axiosInstance.post("/users/register" , data);

        if(res.status == 200){
        navigate("/dashboard");
     }
   }

    return(
        <>
        <div style={{border:"2px solid white", padding:"30px" , width:"30%" , height:"30%"  }}  >
            <form style={{display:"flex" , flexDirection:"column" ,  justifyContent:"center" , alignItems:"center" , gap:"20px"}} onSubmit={handleSubmit(onSubmit)} >
                <input style={{minWidth:"100px" , height:"25px" }}  {...register('name')} placeholder="name" /> 
                <input  style={{minWidth:"100px" , height:"25px"}} {...register('email')} placeholder="email" />
                <input  style={{minWidth:"100px" , height:"25px"}} {...register('password')} placeholder="password" /> 

                <button>Register</button>
            </form>
        </div>
        </>
    )
}