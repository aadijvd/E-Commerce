import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
        <h2>Ecommerce Shop</h2>

        <nav>
            <Link to="/">Home</Link>
            <Link to="/test">Test</Link>
        </nav>
    </header>
  )
}

export default Header