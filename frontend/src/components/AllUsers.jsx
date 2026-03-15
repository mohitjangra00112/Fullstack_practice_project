import { useForm } from "react-hook-form";
import axiosInstance from "../utilities/axiosInstance"

export default function AllUsers(){
 
    const {register , handleSubmit} = useForm();

    
    const handleAll = async(data)=>{
     console.log("All Users ");
const formData = new FormData();
  formData.append("file", data.file[0]); // data.file is an array from react-hook-form
    const res = await axiosInstance.post("/users" , formData);  
       console.log(res);
    }

    return(
        <>
        <div style={{width:"100%" , height:"100%"  }} > 
        <h2> All Users </h2> <br/>
        <form onSubmit={handleSubmit(handleAll)} >
            <input {...register("file")} type="file"  />
        <button style={{width:"200px" , height:"20px"}}  >Submit</button>
        </form>
        </div>
        </>
    )
}