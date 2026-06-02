import { useEffect, useState } from "react"
import ProductCard from "../../components/ProductCard/ProductCard"
import styles from './Shop.module.css'

const Shop = ({ addItem }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
            setProducts(data)
            setLoading(false)
        })
    }, [])

    if(loading) {
        return <p>Loading...</p>
    } 

    return(
        <div className={styles.container}>
            <h1 className={styles.title}>Shop</h1>
            <div className={styles.grid}>
                {products.map((item) => (
                    <ProductCard 
                        key={item.id} 
                        product={item} 
                        addItem={addItem} 
                    />
                ))}
            </div>
        </div>
    )
}

export default Shop