import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchSingleProduct } from '../../store/slices/productsSlice'
import { addToCart } from '../../store/slices/cartSlice'
import { BASE_URL } from '../../store/slices/categoriesSlice'
import NotFoundPage from '../NotFoundPage'
import styles from './index.module.css'

export default function SingleProductPage() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { currentProduct, status } = useSelector((state) => state.products)
    const [count, setCount] = useState(1)

    useEffect(() => {
        dispatch(fetchSingleProduct(id))
    }, [dispatch, id])

    if (status === 'loading') return <p>Loading product...</p>
    if (status === 'failed' || !currentProduct) return <NotFoundPage />

    const handleAdd = () => {
        dispatch(addToCart({ ...currentProduct, count }));
    }

    return (
        <div className={styles.wrapper}>
        <img
            src={`${BASE_URL}${currentProduct.image}`}
            alt={currentProduct.title}
            className={styles.img}
        />
        <div className={styles.info}>
            <h1>{currentProduct.title}</h1>
            <div>
            {currentProduct.discont_price ? (
                <p>
                <strong>${currentProduct.discont_price}</strong>{' '}
                <span style={{ textDecoration: 'line-through' }}>${currentProduct.price}</span>
                </p>
            ) : (
                <p>
                <strong>${currentProduct.price}</strong>
                </p>
            )}
            </div>

            <div className={styles.controls}>
            <button onClick={() => setCount((c) => Math.max(1, c - 1))}>-</button>
            <span>{count}</span>
            <button onClick={() => setCount((c) => c + 1)}>+</button>
            <button onClick={handleAdd}>Add to cart</button>
            </div>

            <div>
            <h3>Description</h3>
            <p>{currentProduct.description}</p>
            </div>
        </div>
        </div>
    )
}
