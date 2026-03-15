import { Route , Routes , Link, NavLink  } from "react-router-dom";


export default function Main(){



    return(
        <>
    <div style={{width:'100%' , height:"100%" , flexDirection:"column"  , alignItems:"center" , display:"flex"}} >

          <div style={{width:"50%" , height:"20%" ,justifyContent:"center" , display:"flex" , backgroundColor:"#FFE2AF" }} >  
             <nav style={{justifyContent:"center" , display:"flex" , gap:"50px" , alignItems:"center"  }} >
       <NavLink to='/login' >Login</NavLink>  <br/>

      <NavLink to='/register' >Register</NavLink>

      <NavLink to="/" > All Users </NavLink>
      </nav>
    </div>
      
</div>

      </>
        
    )
}