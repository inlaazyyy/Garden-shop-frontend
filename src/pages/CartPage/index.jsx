import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
    incrementCount,
    decrementCount,
    removeFromCart,
    clearCart,
} from '../../store/slices/cartSlice'
import { BASE_URL } from '../../store/slices/categoriesSlice'
import styles from './index.module.css'

export default function CartPage() {
    const dispatch = useDispatch()
    const { items, totalCount, totalPrice } = useSelector((state) => state.cart)
    const [orderSuccess, setOrderSuccess] = useState(false)
    const [serverError, setServerError] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm()

    const onSubmitOrder = async (data) => {
        setServerError('')
        try {
        const response = await fetch(`${BASE_URL}/order/send`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...data, items, totalPrice }),
        })
        if (!response.ok) throw new Error('Order error')
        setOrderSuccess(true)
        dispatch(clearCart())
        reset()
        } catch {
        setServerError('Server connection error. Please try again later.')
        }
    }

    return (
        <div>
        <h1>Shopping cart</h1>

        {items.length === 0 ? (
            <div>
            <p>Looks like you have no items in your basket currently.</p>
            <Link to="/products">
                <button className={styles.emptyBtn}>Continue Shopping</button>
            </Link>
            </div>
        ) : (
            <div className={styles.layout}>
            <div>
                {items.map((item) => {
                const price = item.discont_price || item.price
                return (
                    <div key={item.id} className={styles.item}>
                    <div>
                        <h4>{item.title}</h4>
                        <p>
                        ${price} × {item.count} = ${(price * item.count).toFixed(2)}
                        </p>
                    </div>
                    <div>
                        <button onClick={() => dispatch(decrementCount(item.id))}>-</button>
                        <span style={{ margin: '0 10px' }}>{item.count}</span>
                        <button onClick={() => dispatch(incrementCount(item.id))}>+</button>
                        <button
                        onClick={() => dispatch(removeFromCart(item.id))}
                        style={{ marginLeft: '10px' }}
                        >
                        ×
                        </button>
                    </div>
                    </div>
                )
                })}
            </div>

            <div className={styles.orderBox}>
                <h3>Order details</h3>
                <p>{totalCount} items</p>
                <p>
                <strong>Total: ${totalPrice.toFixed(2)}</strong>
                </p>

                <form onSubmit={handleSubmit(onSubmitOrder)} className={styles.form}>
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

                <button type="submit" disabled={isSubmitting || items.length === 0}>
                    {isSubmitting ? 'Sending...' : 'Order'}
                </button>
                {serverError && <p className={styles.error}>{serverError}</p>}
                </form>
            </div>
            </div>
        )}

        {orderSuccess && (
            <div className={styles.modal} onClick={() => setOrderSuccess(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                <h2>Congratulations!</h2>
                <p>Your order has been successfully placed on the website.</p>
                <p>A manager will contact you shortly to confirm your order.</p> <br/>
                <button onClick={() => setOrderSuccess(false)}>Close</button>
            </div>
            </div>
        )}
        </div>
    )
}
