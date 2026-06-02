import styles from './Cart.module.css'

const Cart = ({ cartItems, adjustQuantity, removeItem }) => {
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

    if (cartItems.length === 0) {
        return (
            <div className={styles.container}>
                <h1 className={styles.title}>Your Cart</h1>
                <p className={styles.empty}>Your cart is empty</p>
            </div>
        )
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Your Cart</h1>
            {cartItems.map((item) => (
                <div key={item.id} className={styles.item}>
                    <img 
                        src={item.image} 
                        alt={item.title} 
                        className={styles.image}
                    />
                    <div className={styles.info}>
                        <p className={styles.itemTitle}>{item.title}</p>
                        <p className={styles.itemPrice}>${item.price}</p>
                        <p className={styles.subtotal}>
                            Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </p>
                    </div>
                    <div className={styles.actions}>
                        <div className={styles.controls}>
                            <button 
                                className={styles.quantityBtn}
                                onClick={() => adjustQuantity(item.id, -1)}
                            >-</button>
                            <span className={styles.quantity}>{item.quantity}</span>
                            <button 
                                className={styles.quantityBtn}
                                onClick={() => adjustQuantity(item.id, 1)}
                            >+</button>
                        </div>
                        <button 
                            className={styles.removeBtn}
                            onClick={() => removeItem(item.id)}
                        >Remove</button>
                    </div>
                </div>
            ))}
            <div className={styles.footer}>
                <p className={styles.total}>Total: ${total.toFixed(2)}</p>
                <button className={styles.checkoutBtn}>Checkout</button>
            </div>
        </div>
    )
}

export default Cart