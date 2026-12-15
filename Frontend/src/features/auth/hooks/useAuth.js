import {useContext,useEffect} from "react"
import {AuthContext} from "../auth.context.jsx"
import {login,register,logout,getMe} from "../services/auth.api"
export const useAuth=()=>{
    const context=useContext(AuthContext);  
    const {user,setUser,loading,setLoading}=context;
    const handleLogin=async({email,password})=>{
        setLoading(true);
        try{
            const data=await login({email,password});
            setUser(data.user);
            // const data = await login({email,password});

// console.log("LOGIN RESPONSE:", data);
// console.log("USER:", data.user);

// setUser(data.user);
        }catch(error){
            console.error("Login failed:", error);
        }
        finally{
        setLoading(false);
        }
    }
    const handleRegister=async({username,email,password})=>{
        setLoading(true);
        try{
            const data=await register({username,email,password});
            setUser(data.user);
        }catch(error){
            console.error("Register failed:", error);
        }
        finally{
            setLoading(false);
        }
    }
    const handleLogout=async()=>{
        setLoading(true);
        try{
            await logout();
        }catch(error){
            console.error("Logout failed:", error);
        }
        setUser(null);
        setLoading(false);            
    }


    //TO PREVENT REFRESH 
    useEffect(()=>{
        const getAndSetUser = async()=>{
            try{
                const data=await getMe();
                setUser(data.user);
            }catch(error){
                setUser(null);
                if(error.response?.status !== 401){
                    console.error("Failed to restore session:",error);
                }
            }finally{
                setLoading(false);
            }
        };

        getAndSetUser();
    },[])

    return{
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout
    }              
}