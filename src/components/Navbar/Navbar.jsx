import React, { useRef, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import search from '../../assets/search_icon.svg';
import bell_icon from '../../assets/bell_icon.svg';
import profile_img from '../../assets/profile_img.png';
import caret_icon from '../../assets/caret_icon.svg';
import { logout } from '../../firebase';

const Navbar = () => {
    const navRef = useRef();
    
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 80) {
                navRef.current.classList.add("nav-dark"); // Fixed here
            } else {
                navRef.current.classList.remove("nav-dark"); // Fixed here
            }
        };

        window.addEventListener("scroll", handleScroll);

        // Cleanup listener on unmount
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div ref={navRef} className='navbar'>
            <div className="navbar-left">
                <img src={logo} alt='#' />
                <ul>
                    <li>Home</li>
                    <li>TV Shows</li>
                    <li>Movies</li>
                    <li>New & Popular</li>
                    <li>My List</li>
                    <li>Browse by Languages</li>
                </ul>
            </div>
            <div className="navbar-right">
                <img src={search} alt="" className='icons' />
                <p>Kids</p>
                <img src={bell_icon} alt="" className='icons' />
                <div className="navbar-profile">
                    <img src={profile_img} alt="" className='icons' />
                    <img src={caret_icon} alt="" />
                    <div className="dropdown">
                        <p onClick={()=>{logout()}}>Sign Out of Netflix</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
