import {useForm} from "react-hook-form";
import axiosInstance from "../utilities/axiosInstance";

export default function UserForm(){
    const {register , handleSubmit } = useForm();

    const onSubmit =async(data)=>{
        console.log(data);
        await axiosInstance.post("/users/add", data);
    }

    return(
        <>
        
<form onSubmit = {handleSubmit(onSubmit)} >
    <input {...register('name')} placeholder="name" />
    <input {...register('email')} placeholder="email" />
    <button>Submit</button>
</form>

        </>
    )
}