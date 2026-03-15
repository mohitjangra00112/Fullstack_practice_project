import { Route , Routes , Link, NavLink  } from "react-router-dom";
import Login from "../components/login";
import Register from "../components/register";
import Dashboard from "../components/Dashboard";
import AllUsers from "../components/AllUsers";

export default function Approutes(){



    return (

        <>
        <div style={{width:"50%" , height:"50%" , backgroundColor:"#FF9760", justifyContent:"center" , display:"flex" }}  >
      
        <Routes>
        <Route path="/login" element={<Login/>}  />
        <Route path="/register" element={<Register/>}  />
        <Route path="/dashboard"  element={<Dashboard/>}  />
        <Route path ="/" element={<AllUsers />} />a
        </Routes>
        </div>
        </>
    )
}