export default function Navbar(){
    return(
        <nav className="navbar">
        <ul className="menuBar">
          <li><a href="#work">WORK</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
        <div className="notificationBox">
          <p className="notify">NOTIFICATION</p>
          <div className="count">5</div>
        </div>
      </nav>
    );
}