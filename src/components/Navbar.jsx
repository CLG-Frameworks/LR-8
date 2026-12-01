
import logo from "../assets/logo.svg"
import {FaBars, FaTwitter} from "react-icons/fa";
import Sidebar from "./Sidebar.jsx";
import SocialLinks from "./SocialLinks.jsx";
import {useState} from "react";

const Navbar = () => {

    const [showLinks, setShowLinks] = useState(false);

    return (
        <nav>
            <div className="nav-center">
                <div className="nav-header">
                    <img src={logo} alt="logo" />
                    <button className="nav-toggle">
                        <FaBars />
                    </button>
                </div>
                <div className="link-container show-container">
                    {showLinks ?? <Sidebar />}
                </div>
                <SocialLinks />
            </div>
        </nav>
    )
};

export default Navbar;