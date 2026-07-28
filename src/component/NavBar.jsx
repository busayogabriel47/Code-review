import { Link } from 'react-router-dom'

function Header(){
    return(
        <>
            <header>
                    <nav className="navbar-container">
                        <div className="logo">
                        <Link to="/">
                            <img src="/assets/img.jpeg" alt="Cloudtop G Logo" className="logo-img"/>
                            <span>Cloudtop G</span>
                        </Link>
                        </div>
                        <div className="items">
                        <ul className="nav-items">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/signup">Sign Up</Link></li>
                            <li><Link to="/signin">Sign In</Link></li>
                        </ul>
                        </div>
                        <div className="buttons">
                        <Link to="/signup" className="btn btn-primary">Get Started</Link>
                        <Link to="/signin" className="btn btn-secondary">Log in</Link>
                        </div>
                        {/* <!-- Mobile menu toggle --> */}
                        <div className="menu-toggle">&#9776;</div>
                    </nav>
            </header>

        </>
    )
}

export default Header
