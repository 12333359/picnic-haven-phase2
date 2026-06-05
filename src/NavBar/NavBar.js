import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <header>
      <div className="black-top">
        <h1>🌿 Picnic Haven</h1>
        <nav className="nav-menu">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/booking">Book a Picnic</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
      <div className="hamburger">☰</div>
    </header>
  );
}

export default NavBar; 