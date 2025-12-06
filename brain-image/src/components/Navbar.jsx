import React from "react";
import {Link} from "react-router-dom";
function Navbar(){
    return(
        <header className="nav">
            <div className="container">
                <div className="logo">
                    <img src='/src/assets/logo.png' alt="Brainimage logo"/>
                </div>
                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/about">About us</Link>
                    <Link to="/blog">Blog</Link>
                    <Link to="/carrers">Carrers</Link>
                </nav>
            </div>
        </header>
    )
}
export default Navbar