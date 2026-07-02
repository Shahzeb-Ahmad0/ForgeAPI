import './App.css'
import Layout from './utils/Layout.jsx'
import Home from "./pages/Home.jsx"
import Bodypart from './pages/Bodypart.jsx'
import Apidetail from './pages/Apidetail.jsx'
import { Routes,Route } from 'react-router-dom'
import About from './pages/About.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Error from './utils/Error.jsx'
import SignUp from './pages/SignUp.jsx'
import Login from './pages/Login.jsx'

function App() {

  return (
    <>
    <Routes>

      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/apis" element={<Bodypart/>}/>
        <Route path="/api/:id" element={<Apidetail/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/docs" element={<Dashboard/>}/>
      </Route>
      
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/error" element={<Error/>}/>
        <Route path="*" element={<Error/>}/>
    </Routes>
    </>
  )
}

export default App
