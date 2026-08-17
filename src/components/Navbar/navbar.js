import React, { useState } from 'react'
import './navbar.css'
import logo from '../../assets/logo.jpg'
import button from '../../assets/button.png'
import { Link } from 'react-scroll'
import menu from '../../assets/hamburger-menu.png';

const Navbar =()=>{
    const [showMenu,setShowMenu] = useState(false);
    return(
        <nav className='navbar'>
            <img src={logo} alt='logo' className='logo'/>
            <div className='desktopMenu'>
                <Link activeClass='active' to='welcome' spy={true} smooth={true} offset={-100} duration={500} className="desktopMenuListItem">Home</Link>
                {/* <Link activeClass='active' to='welcome' spy={true} smooth={true} offset={-50} duration={500} className="desktopMenuListItem">About</Link> */}
                <Link activeClass='active' to='skills' spy={true} smooth={true} offset={-50} duration={500} className="desktopMenuListItem">Skills</Link>
                <Link activeClass='active' to='contactPage' spy={true} smooth={true} offset={-50} duration={500} className="desktopMenuListItem">Testimonials</Link>
            </div>
            <button className='desktopMenuButton' onClick={()=>{
                    document.getElementById('contacts').scrollIntoView({behavior:'smooth'});
                }}>
                <img src={button} alt='Button'  className='desktopMenuImg' />
                Contact Me
            </button>
            <img src={menu} alt='menu' className='MobileMenu' onClick={()=>setShowMenu(!showMenu)}/>
            <div className='navMenu' style={{display: showMenu? 'flex':'none'}}>
                <Link activeClass='active' to='welcome' spy={true} smooth={true} offset={-100} duration={500} className="listItem" onClick={()=>setShowMenu(false)}>Home</Link>
                {/* <Link activeClass='active' to='welcome' spy={true} smooth={true} offset={-50} duration={500} className="desktopMenuListItem">About</Link> */}
                <Link activeClass='active' to='skills' spy={true} smooth={true} offset={-50} duration={500} className="listItem" onClick={()=>setShowMenu(false)}>Skills</Link>
                <Link activeClass='active' to='contactPage' spy={true} smooth={true} offset={-50} duration={500} className="listItem" onClick={()=>setShowMenu(false)}>Testimonials</Link>
                <Link activeClass='active' to='contacts' spy={true} smooth={true} offset={-50} duration={500} className="listItem" onClick={()=>setShowMenu(false)}>Contact</Link>
            </div>
        </nav>
    )
}

export default Navbar