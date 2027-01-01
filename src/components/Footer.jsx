import "./Footer.css";
import { Link } from "react-router-dom";
function Footer(){
    return(
        <>
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-data">
                        <h1>Creativ</h1>
                        <h2>Let's Talk</h2>
                        <a href="mailto:creativestudios@gmail.com">creativestudios@gmail.com</a>
                        <a href="tel:+91 8428048802" aria-label="Call our team">+91 8428048802</a>
                    </div>

                    <div className="footer-links">
                        <h2>Quick Links</h2>
                        <ul>
                            <li><Link to="/services" className="hover">Services</Link></li>
                            <li><Link to = "/about" className="hover">About</Link></li>
                            <li><Link to="/contact" className="hover">Contact</Link></li>
                        </ul>
                    </div>
                    <div className='footer-bottom'>
                        <p> &copy; {new Date().getFullYear()} Creativ. All rights reserved.</p>
                    </div>
                </div>
            </footer>


        </>
    )
}
export default Footer;