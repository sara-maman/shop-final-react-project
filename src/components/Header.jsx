import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Header() {
    const cartCount = useSelector(state => state.products.numOfItemsInCart);
    const wishlistCount = useSelector(state => state.products.wishlist.length);

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link to="/" className="brand"><span className="brand-mark">N</span><span>NOVA<span className="brand-light"> MARKET</span></span></Link>
                <nav className="header-actions" aria-label="Store shortcuts">
                    <Link to="/wishlist" className="header-link"><span>💖</span><span className="nav-count">{wishlistCount}</span></Link>
                    <Link to="/cart" className="cart-link"><span>🛒</span><span className="nav-count cart-count">{cartCount}</span></Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
