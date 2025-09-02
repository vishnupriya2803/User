import { useState } from 'react'
import './app.css'
import axios from 'axios';

const Login = () => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [msg,setMsg]=useState('');
    const handleSumbit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post('http://localhost:3000/auth/login',{
                email,
                password
            });
            console.log("Token from backend:",res.data.token)
            localStorage.setItem("token",res.data.token)
            setMsg("User Login Successfully");
        }catch(err){
            setMsg(err.massage)
        }
    }

  return (
    <div className="font-serif  p-6">
        <h1 className='font-blue-200'>Login</h1>
        <form onSubmit={handleSumbit} className='shadow-xl/30'>
        <label htmlFor="email">Email:</label><br />
        <input type="email" placeholder='enter your email' value={email} onChange={(e)=>setEmail(e.target.value)} /><br />
        <label htmlFor="password">Password:</label><br />
        <input type="password" placeholder='enter your password' value={password} onChange={(e)=>setPassword(e.target.value)} /><br />
        
        <button className='font-blue-50 bg-blue-50 border-black-200'>Login</button>
        </form>
        {msg && <p>{msg}</p>}
    </div>
  )
}

export default Login