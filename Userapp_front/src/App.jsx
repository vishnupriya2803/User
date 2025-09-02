
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './login'
import Register from './Register'

function App() {

  return (
    <div className='shadow-xl/30 justify-center ml-130'>
    <BrowserRouter>
      <nav className='p-4 bg-gray-200 flex gap-6 font-blue-200 font-serif '>
        <Link to='/register'>Register</Link>
        <Link to='/login'>Login</Link>
      </nav>
      <Routes>
        <Route path='/register' element={<Register/>}>Register</Route>
        <Route path='/login' element={<Login/>}>Login</Route>
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
