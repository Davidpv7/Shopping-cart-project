import { Link } from "react-router-dom"
import styles from './Home.module.css'

const Home = () => {
    return (
        <div className={styles.hero}>
            <h1 className={styles.title}>Summer Collection</h1>
            <p className={styles.tagline}>Clean lines. Minimal design. Made to last.</p>
            <Link to='/shop' className={styles.cta}>Shop Now</Link>
        </div>
    )
}

export default Home