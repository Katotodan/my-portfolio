import React from 'react';
import Link from 'next/link';
import {
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub
} from "react-icons/fa";

const Footer: React.FC = () => (
    
    <footer className='wrap footer'>
       
        <div id="contact">
            <h2>Contact Me</h2>
            <div className="chips">
                <Link href="mailto:katotodan@gmail.com" aria-label="Email">
                    <FaEnvelope className='about-icon'/>
                </Link>

                <Link href="https://wa.me/243976406567" aria-label="WhatsApp">
                    <FaWhatsapp className='about-icon whatsapp'/>
                </Link>

                <Link href="https://www.linkedin.com/in/apipawe-katoto-daniel-68a94422b/" aria-label="LinkedIn">
                    <FaLinkedin className='about-icon linkedin'/>
                </Link>

                <Link href="https://github.com/Katotodan" aria-label="GitHub">
                    <FaGithub className='about-icon'/>
                </Link>
            </div>
            
        </div>
         <div>
            <span>Designed & Built by Daniel Katoto </span> <br/>
            &copy; {new Date().getFullYear()} Daniel Katoto.
            All rights reserved
        </div>
    </footer>
);



export default Footer;