import React from "react"
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import { BASE_URL } from '../../store/slices/categoriesSlice'
import styles from './index.module.css'

export default function ProductCard({ product }) {
    const dispatch = useDispatch()

    const discountPercent = product.discont_price
        ? Math.round(((product.price - product.discont_price) / product.price) * 100)
        : null
    
    const handleAdd = () => {
        dispatch(addToCart(product))
    }

    return (
        <div className={styles.card}>
            <Link to={`/products/${product.id}`}>
                <img
                    src={`${BASE_URL}${product.image}`}
                    alt={product.title}
                    className={styles.img}
                />
                <h4>{product.title}</h4>
            </Link>
            
            <div className={styles.prices}>
                {product.discont_price ? (
                    <>
                        <strong>${product.discont_price}</strong>
                        <span className={styles.oldPrice}>${product.price}</span>
                        <span className={styles.badge}>-{discountPercent}%</span>
                    </>
                ) : (
                    <strong>${product.price}</strong>
                )}
            </div>

            <button onClick={handleAdd}>Add to cart</button>
        </div>
    )
}