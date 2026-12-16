import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAllProducts } from '../../store/slices/productsSlice'
import ProductCard from '../../components/ProductCard'
import styles from './index.module.css'

export default function ProductsPage({ onlySales = false }) {
    const dispatch = useDispatch()
    const { list, status, error } = useSelector((state) => state.products)

    const [minPrice, setMinPrice] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [discountOnly, setDiscountOnly] = useState(onlySales)
    const [sortBy, setSortBy] = useState('default')

    useEffect(() => {
        setDiscountOnly(onlySales)
    }, [onlySales])

    useEffect(() => {
        dispatch(fetchAllProducts())
    }, [dispatch])

    if (status === 'loading') return <p>Loading products...</p>
    if (status === 'failed') return <p>Error: {error}</p>

    const filteredProducts = list
        .filter((item) => {
        const actualPrice = item.discont_price || item.price
        if (minPrice !== '' && actualPrice < Number(minPrice)) return false
        if (maxPrice !== '' && actualPrice > Number(maxPrice)) return false
        if (discountOnly && !item.discont_price) return false
        return true
        })
        .sort((a, b) => {
        const priceA = a.discont_price || a.price
        const priceB = b.discont_price || b.price
        if (sortBy === 'price-asc') return priceA - priceB
        if (sortBy === 'price-desc') return priceB - priceA
        return 0
        })

    return (
        <div>
        <h1>{onlySales ? 'Discounted items' : 'All products'}</h1>

        <div className={styles.filters}>
            <label>
            Price{' '}
            <input
                type="number"
                min="0"
                value={minPrice}
                onKeyDown={(e) => {
                    if (e.key === '-' || e.key === 'e') e.preventDefault()
                }}
                onChange={(e) => {
                    const val = e.target.value
                    if (val === '' || Number(val) >= 0) setMinPrice(val)
                }}
                placeholder="from"
            />
            </label>
            <label>
            <input
                type="number"
                min="0"
                value={maxPrice}
                onKeyDown={(e) => {
                    if (e.key === '-' || e.key === 'e') e.preventDefault()
                }}
                onChange={(e) => {
                    const val = e.target.value
                    if (val === '' || Number(val) >= 0) setMaxPrice(val)
                }}
                placeholder="to"
            />
            </label>

            {!onlySales && (
            <label>
                Discounted items{' '}
                <input
                type="checkbox"
                checked={discountOnly}
                onChange={(e) => setDiscountOnly(e.target.checked)}
                />
            </label>
            )}

            <label>
            Sorted{' '}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="default">by default</option>
                <option value="price-asc">price: low-high</option>
                <option value="price-desc">price: high-low</option>
            </select>
            </label>
        </div>

        <div className={styles.grid}>
            {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
        </div>
        </div>
    )
}
