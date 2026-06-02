import { Link } from "react-router-dom"
import styles from './Navbar.module.css'

const NavBar = ({ cartItems }) => {
    return (
        <nav className={styles.nav}>
            <Link to='/' className={styles.logo}>MINIMA</Link>
            <div className={styles.links}>
                <Link to='/' className={styles.link}>Home</Link>
                <Link to='/shop' className={styles.link}>Shop</Link>
                <Link to='/cart' className={styles.link}>
                    Cart
                    {cartItems.length > 0 && (
                        <span className={styles.cartCount}>{cartItems.length}</span>
                    )}
                </Link>
            </div>
        </nav>
    )
}

export default NavBar