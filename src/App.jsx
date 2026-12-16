import React from "react"
import { Routes, Route } from "react-router-dom"
import Header from './components/Header'
import Footer from './components/Footer'
import MainPage from './pages/MainPage'
import CategoriesPage from './pages/CategoriesPage'
import CategoryProductsPage from './pages/CategoryProductsPage'
import ProductsPage from './pages/ProductsPage'
import SingleProductPage from './pages/SingleProductPage'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
    return (
        <div>
            <Header />
            <main className="container" style={{ minHeight: '70vh', padding: '20px'}}>
                <Routes>
                    <Route path="/" element={<MainPage />} />
                    <Route path="/categories" element={<CategoriesPage />} />
                    <Route path="/categories/:id" element={<CategoryProductsPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/sales" element={<ProductsPage onlySales={true} />} />
                    <Route path="/products/:id" element={<SingleProductPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}