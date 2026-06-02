import { useState } from "react"
import styles from './ProductCard.module.css'

const ProductCard = ({ product, addItem }) => {
    const [quantity, setQuantity] = useState(1);

    const handleAdd = () => {
        addItem({ ...product, quantity });
    }

    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img 
                    src={product.image} 
                    alt={product.title} 
                    className={styles.image}
                />
            </div>
            <p className={styles.category}>{product.category}</p>
            <h2 className={styles.title}>{product.title}</h2>
            <p className={styles.price}>${product.price}</p>
            <div className={styles.controls}>
                <button 
                    className={styles.quantityBtn}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >-</button>
                <input
                    type="number"
                    className={styles.quantityInput}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                />
                <button 
                    className={styles.quantityBtn}
                    onClick={() => setQuantity(quantity + 1)}
                >+</button>
            </div>
            <button className={styles.addBtn} onClick={handleAdd}>Add to Cart</button>
        </div>
    )
}

export default ProductCard