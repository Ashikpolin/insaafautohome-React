import { Link } from "react-router-dom";
function Navbar() {

    return (
        <nav className="navbar navbar-expand-lg fixed-top site-navbar">
            <div className="container">

                {/* Logo */}
                <Link className="navbar-brand site-logo" to="/">

                    <div className="logo-icon">
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
                            <path 
                                d="M19 3 L34 9 V20 C34 29 19 35 19 35 C19 35 4 29 4 20 V9 Z"
                                fill="#111"
                                stroke="#3ddc4b"
                                strokeWidth="1.5"
                            />

                            <path 
                                d="M15 20 C15 20 14 13 18 11 C18 11 17 14 19 15 L21 13 C23 15 23 18 21 20 L23 25 L21 26 L19 21 L17 26 L15 25 Z"
                                fill="#3ddc4b"
                            />
                        </svg>
                    </div>


                    <div className="logo-text">
                        <span className="logo-name">
                            INSAAF AUTO
                        </span>

                        <span className="logo-tagline">
                            CARE · QUALITY · TRUST
                        </span>
                    </div>

                </Link>


                {/* Mobile Menu Button */}
                <button 
                    className="navbar-toggler border-0"
                    type="button"
                >

                    <span className="toggler-bar"></span>
                    <span className="toggler-bar"></span>
                    <span className="toggler-bar"></span>

                </button>


                {/* Menu */}
                <div className="collapse navbar-collapse">

                    <ul className="navbar-nav mx-auto gap-lg-1">


                        <li className="nav-item">
                            <Link 
                                className="nav-link site-nav-link active"
                                to="/"
                            >
                                HOME
                            </Link>
                        </li>


                        <li className="nav-item dropdown">

                            <Link 
                                className="nav-link site-nav-link dropdown-toggle"
                                to="/services"
                            >
                                SERVICES
                            </Link>


                            <ul className="dropdown-menu site-dropdown">

                                <li>
                                    <Link className="dropdown-item" to="/services/engine">
                                        Engine Service
                                    </Link>
                                </li>

                                <li>
                                    <Link className="dropdown-item" to="/services/brake">
                                        Brake Service
                                    </Link>
                                </li>

                                <li>
                                    <Link className="dropdown-item" to="#">
                                        Chain Service
                                    </Link>
                                </li>

                                <li>
                                    <Link className="dropdown-item" to="#">
                                        Electrical Service
                                    </Link>
                                </li>

                                <li>
                                    <Link className="dropdown-item" to="#">
                                        Full Bike Checkup
                                    </Link>
                                </li>

                            </ul>

                        </li>


                        <li className="nav-item">
                            <Link className="nav-link site-nav-link" to="#">
                                PACKAGES
                            </Link>
                        </li>


                        <li className="nav-item">
                            <Link className="nav-link site-nav-link" to="/about">
                                ABOUT US
                            </Link>
                        </li>


                        <li className="nav-item">
                            <Link className="nav-link site-nav-link" to="/contact">
                                CONTACT US
                            </Link>
                        </li>


                    </ul>


                    {/* Buttons */}
                    <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">

                        <Link href="#" className="btn btn-login">
                            LOG IN
                        </Link>


                        <Link href="#" className="btn btn-book">
                            BOOK SERVICE
                        </Link>

                    </div>


                </div>


            </div>
        </nav>
    )
}


export default Navbar;