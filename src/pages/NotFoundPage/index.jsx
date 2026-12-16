import React from "react"
import { Link } from 'react-router-dom'
import styles from './index.module.css'

export default function NotFoundPage() {
    return (
        <div className={styles.wrapper}>
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>We're sorry, the page you requested could not be found.
                Please go back to the homepage.
            </p>
            <Link to="/">
                <button>Go Home</button>
            </Link>
        </div>
    )
}