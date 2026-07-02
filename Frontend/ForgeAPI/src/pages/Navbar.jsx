import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button"
import "../styles/Navbar.css";
import { Link } from "react-router-dom";
import {
  Avatar,
  AvatarImage,
} from "@/components/ui/avatar"
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useEffect } from "react";


function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn,setIsLoggedIn] = useState(false);

  const navigate = useNavigate();


  useEffect(() => {
    async function checkLogin() {
      try {
        const res = await axios.get("/api/auth");
        setIsLoggedIn(res.data.loggedIn);
      } catch (err) {
        console.log(err);
      }
    }
    checkLogin();
  }, []);


  async function logoutMethod() {
    try {
      let respData = await axios.post('/api/logout')
      // console.log(respData.data);
      if(respData.data.success) {
        setIsLoggedIn(false);
        navigate('/',{
          state:{
            message:"Succesfully logged out",
          }
        });
      }
    }
    catch(e) {
      console.log(e);
    }
  }

  return (
    <nav className="sticky top-0 z-50 w-full   bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between py-4">

        <a href="/" className="text-2xl font-bold flex">
          <Avatar className="mr-4">
            <AvatarImage
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAPyoYrqGRW04lCroOiiwRebchMKPONxFOuM9SL9FtAA&s=10"
              alt="@shadcn"
              className="grayscale"
            />
          </Avatar>
          <h1 className="text-2xl font-bold text-[#172B4D] brand">
              Forge<span className="text-[#0052CC]">API</span>
          </h1>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <Link to="/" className="nav-items">
            Home
          </Link>
          <Link to="/apis" className="nav-items">
            APIs
          </Link> 
          <Link to="/docs" className="nav-items">
            Dashboard
          </Link>
          <Link to="/about" className="nav-items">
            About
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn?<Button variant="outline" className="navBtn" onClick={logoutMethod}>Logout</Button>:null}

          {!isLoggedIn?<Button variant="outline" className="navBtn" onClick={()=>navigate('/login')}>Login</Button>:null}
          {!isLoggedIn?<Button variant="outline" className="navBtn" onClick={()=>navigate('/signup')}>Get Started</Button>:null}

        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-gray-800 bg-black md:hidden">
          <div className="flex flex-col gap-4 px-6 py-5">
           <Link to="/">
            Home
          </Link>
          <Link to="/apis">
            APIs
          </Link>
          <Link to="/docs">
            Docs
          </Link>
          <Link to="/about">
            About
          </Link>

            <button className="rounded-lg border border-gray-700 py-2" onClick={()=>navigate('/login')}>
              Login
            </button>

            <button className="rounded-lg bg-blue-600 py-2 text-white" onClick={()=>navigate('/signup')}>
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;