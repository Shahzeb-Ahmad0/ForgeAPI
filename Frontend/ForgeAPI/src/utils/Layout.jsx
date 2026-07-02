import Navbar from "../pages/Navbar.jsx";
import Footer from "../pages/Footer.jsx";
import {Outlet} from "react-router-dom";

export default function Layout(){ 
    return (
        <>
        <Navbar/>   
        <Outlet/>
        <Footer/>
        </>
    );
}