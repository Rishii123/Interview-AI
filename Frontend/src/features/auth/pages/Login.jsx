import"../auth.form.scss";
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {useNavigate} from "react-router-dom"
const Login = () => {

    const {loading, handleLogin}=useAuth();
    const navigate = useNavigate();

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    
  const handelSubmit = async (e) => {
    // e.preventDefault();
    // await handleLogin({email,password});
    // navigate("/");
    e.preventDefault();

    console.log("Login button clicked");

    await handleLogin({email,password});

    console.log("HandleLogin completed");

    navigate("/");

    console.log("Navigation executed");
  };


  if (loading) {
    return <div>Loading...</div>;
  }
  return (
    <main>
      <div className="form-container">
        <h1>LOGIN</h1>
        <form onSubmit={handelSubmit}>
        <div className="input-group">
            <label htmlFor="email">Email</label>
            <input 
            onChange={(e)=>setEmail(e.target.value)}
            type="email" id="email" name="email" placeholder='enter ur email address' />
        </div>
        <div className="input-group">
            <label htmlFor="password">Password</label>
            <input 
                        onChange={(e)=>setPassword(e.target.value)}

type="password" id="password" name="password" placeholder='enter ur password' />
        </div>
        <button className="button primary-button">Login</button>
        </form>
        <p>Don't have an account? <Link to='/register'>Register</Link></p>

      </div>
    </main>
  )
}

export default Login
