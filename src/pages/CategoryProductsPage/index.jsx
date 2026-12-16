import React, { useEffect } from "react";
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductsByCategory } from '../../store/slices/productsSlice'
import ProductCard from '../../components/ProductCard'
import styles from './index.module.css'

export default function CategoryProductsPage() {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { list, categoryTitle, status, error } = useSelector((state) => state.products)

    useEffect(() => {
        dispatch(fetchProductsByCategory(id))
    }, [dispatch, id])

    if (status === 'loading') return <p>Loading products...</p>
    if (status === 'failed') return <p>Error: {error}</p>

    return (
        <div>
            <h1>{categoryTitle}</h1>
            <div className={styles.grid}>
                {list.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}