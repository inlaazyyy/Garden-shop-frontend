import React, { useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchCategories, BASE_URL } from '../../store/slices/categoriesSlice'
import styles from './index.module.css'

export default function CategoriesPage() {
    const dispatch = useDispatch()
    const { list, status, error } = useSelector((state) => state.categories)

    useEffect(() => {
        dispatch(fetchCategories())
    }, [dispatch])

    if (status === 'loading') return <p>Loading categories...</p>
    if (status === 'failed') return <p>Error: {error}</p>

    return (
        <div>
            <h1>Categories</h1>
            <div className={styles.grid}>
                {list.map((cat) => (
                    <Link key={cat.id} to={`/categories/${cat.id}`} className={styles.card}>
                        <img src={`${BASE_URL}${cat.image}`} alt={cat.title} />
                        <h3>{cat.title}</h3>
                    </Link>
                ))}
            </div>
        </div>
    )
}