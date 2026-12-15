import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router-dom";
import React, { Children } from 'react'


//its a kind of wrapper therefore CHILDREN
const Protected = ({children}) => {
    const{loading,user}=useAuth();
    // const navigate=useNavigate();
    if(loading){
        return (<main>LOADING...</main>)
    }
    if(!user){
        return <Navigate to={'/login'}/>
    }
  return children
}

export default Protected