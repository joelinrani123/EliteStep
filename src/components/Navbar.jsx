import logo from "../assets/logo.png"

function Navbar(){
    return(
        <nav className="navbar">
            <div className="logo">
            <img src={logo} alt="EliteStep logo" />
            </div>

           <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Shop</a></li>
            <li><a href="#">Contact</a></li>

           </ul>

        </nav>
    )
}

export default Navbar