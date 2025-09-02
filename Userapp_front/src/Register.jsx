import './app.css'
import { useState } from 'react'
import axios from 'axios'

const Register = () => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [msg,setmsg]=useState('');
    const handleSumbit=async(e)=>{
        e.preventDefault();
        try{
            const res=await axios.post('http://localhost:3000/auth/register',{
                email,
                password
            });
            setmsg(res.data.message);
        }catch(err){
            setmsg(err.message)
        }
    }
  return (
    <div className="font-serif p-6 ">
        <h1 className='font-blue-200'>Register</h1>
        <form onSubmit={handleSumbit} className='shadow-xl/30 justify-self-center'>
        <label htmlFor="email">Email:</label><br />
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='enter your email'/><br />
        <label htmlFor="password">Password:</label><br />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='enter your password' /><br />
        <button className='font-blue-50 bg-blue-50 border-black-200'>Register</button>
        </form>
        {msg && <p className='mt-2'>{msg}</p>}
    </div>
  )
}

export default Register