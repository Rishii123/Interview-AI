import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import"../auth.form.scss";

const Register = () => {
  const{loading,handleRegister}=useAuth()
  const navigate = useNavigate();
  const [username,setUsername]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");  

  const handleSubmit= async (e) => {
    e.preventDefault();
    await handleRegister({username,email,password})
    navigate("/")
  }
  if(loading){
    return(<main>Loading...</main>)
  }
  return ( 
    <main>
      <div className="form-container">
        <h1>REGISTER</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input 
            onChange={(e)=>{setUsername(e.target.value)}}
            type="text" id="username" name="username" placeholder='enter ur username' />
        </div>
        <div className="input-group">
            <label htmlFor="email">Email</label>
            <input 
            onChange={(e)=>{setEmail(e.target.value)}}           
            type="email" id="email" name="email" placeholder='enter ur email address' />
        </div>
        <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
            onChange={(e)=>{setPassword(e.target.value)}}
            type="password" id="password" name="password" placeholder='enter ur password' />
        </div>
        <button className="button primary-button">Register</button>
        </form>
        <p>Already have an account? <Link to='/login'>Login</Link></p>
      </div>
    </main>
  )
}

export default Register