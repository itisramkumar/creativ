import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";
import compLogo from "../assets/logo.png";
function Navbar(){
    const[isOpen, setIsOpen] = useState(false);
    const toggleMenu = ()=>{
        setIsOpen(!isOpen);
    };
    return(
        <nav className="nav-sec">
            <a href="#" className="brand">
                <img src={compLogo} alt="creativ-logo" className="brand-logo" />
                <span className="brand-name">Creativ</span>
            </a>

            <button className="menu" onClick={toggleMenu} aria-label="Toggle Navigation">
                {isOpen ? '✕' : '☰'}
            </button>
            <div className={`nav-links ${isOpen? 'active':''}`}>
                <Link to="/" onClick={toggleMenu} >Home</Link>
                <Link to="/services" onClick ={toggleMenu}>Services</Link>
                <Link to="/about" onClick={toggleMenu}>About</Link>
                <Link to="/contact" onClick={toggleMenu} className="cta">Contact Us</Link>
            </div>
        </nav>
        
    );
    
}
export default Navbar;