{/*Import navbar logo from assests*/}
{/*Note I move the assets folder inside the public folder*/}
import cloudtopG from "../../public/assets/cloudtopG.jpeg"
import { Link } from "react-router-dom"

function Header(){
    return(
        <>
            <header>
                    <nav class="navbar-container">
                        <div class="logo">
                            {/* Study the way i change <a href=""> to <Link to="/"> to make the logo route to home when user click the logo*/}
                        <Link to="/">
                        {/* Note Im using the image i impoted above here to render the logo*/}
                            <img src={cloudtopG} alt="Cloudtop G Logo" class="logo-img"/>
                            <span>Cloudtop G</span>
                        </Link>
                        </div>
                        <div class="items">
                        <ul class="nav-items">
                            <li><a href="/">Home</a></li>
                            <li><a href="/about.html">About</a></li>
                            <li><a href="/services.html">Services</a></li>
                            <li><a href="/contact.html">Contact</a></li>
                        </ul>
                        </div>
                        <div class="buttons">
                        {/* Study the way i change <a href="/signup"> to <Link to="/signup"> to make the logo route to home when user click the logo*/}
                        <Link to="/signup" class="btn btn-primary">Get Started</Link>
                        <button class="btn btn-secondary">Log out</button>
                        </div>
                        {/* <!-- Mobile menu toggle --> */}
                        <div class="menu-toggle">&#9776;</div>
                    </nav>
            </header>

        </>
    )
}

export default Header