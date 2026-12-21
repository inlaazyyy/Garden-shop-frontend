import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { fetchCategories, BASE_URL } from '../../store/slices/categoriesSlice'
import { fetchAllProducts } from '../../store/slices/productsSlice'
import ProductCard from '../../components/ProductCard'
import styles from './index.module.css'

export default function MainPage() {
    const dispatch = useDispatch()
    const categories = useSelector((state) => state.categories.list)
    const products = useSelector((state) => state.products.list)
    const [couponMessage, setCouponMessage] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm()

    useEffect(() => {
        dispatch(fetchCategories())
        dispatch(fetchAllProducts())
    }, [dispatch])

    const saleProducts = products.filter((p) => p.discont_price !== null).slice(0, 4)

    const onSubmitCoupon = async (data) => {
        try {
        const response = await fetch(`${BASE_URL}/sale/send`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        })
        if (!response.ok) throw new Error('Server error')
        setCouponMessage('Request for 5% discount has been sent!')
        reset()
        } catch {
        setCouponMessage('Failed to send request. Check server connection.')
        }
    }

    return (
        <div>
        <section className={`${styles.section} ${styles.hero}`}>
            <h1>Amazing Discounts on Garden Products!</h1>
            <Link to="/sales">
            <button>Check out</button>
            </Link>
        </section>

        <section className={styles.section}>
            <h2>Categories</h2>
            <div className={styles.grid}>
            {categories.slice(0, 4).map((cat) => (
                <Link key={cat.id} to={`/categories/${cat.id}`} className={styles.catCard}>
                <img src={`${BASE_URL}${cat.image}`} alt={cat.title} />
                <p>{cat.title}</p>
                </Link>
            ))}
            </div>
        </section>

        <section className={styles.formBox}>
            <h2>5% off on the first order</h2>
            <form onSubmit={handleSubmit(onSubmitCoupon)} className={styles.form}>
            <input
                placeholder="Name"
                {...register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Minimum 2 characters' },
                })}
            />
            {errors.name && <span className={styles.error}>{errors.name.message}</span>}

            <input
                placeholder="Phone number"
                {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                    value: /^\+?[0-9]{10,15}$/,
                    message: 'Invalid phone format (10-15 digits)',
                },
                })}
            />
            {errors.phone && <span className={styles.error}>{errors.phone.message}</span>}

            <input
                placeholder="Email"
                {...register('email', {
                required: 'Email is required',
                pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Invalid email address',
                },
                })}
            />
            {errors.email && <span className={styles.error}>{errors.email.message}</span>}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Get a discount'}
            </button>
            {couponMessage && <p>{couponMessage}</p>}
            </form>
        </section>

        <section className={styles.section}>
            <h2>Sale</h2>
            <div className={styles.grid}>
            {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        </section>
        </div>
    )
}
