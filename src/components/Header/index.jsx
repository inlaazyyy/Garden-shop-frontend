import React from "react"
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import styles from './index.module.css'

export default function Header() {
    const totalCount = useSelector((state) => state.cart.totalCount)

    return (
        <header className={styles.header}>
            <div className={`container ${styles.inner}`}>
                <Link to="/" className={styles.logo}>
                    <img src="public\logo.svg" alt="Garden Shop" width="44" height="44"/>
                </Link>
                <nav className={styles.nav}>
                    <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : '')}>
                        Main Page
                    </NavLink>
                    <NavLink to="/categories" className={({ isActive }) => (isActive ? styles.active : '')}>
                        Categories
                    </NavLink>
                    <NavLink to="/products" className={({ isActive }) => (isActive ? styles.active : '')}>
                        All products
                    </NavLink>
                    <NavLink to="/sales" className={({ isActive }) => (isActive ? styles.active : '')}>
                        All sales
                    </NavLink>
                </nav>
                <Link to="/cart">Cart ({totalCount})</Link>
            </div>
        </header>
    )
}