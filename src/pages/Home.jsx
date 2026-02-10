import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import Error from '../components/Error'
import { getProducts, getCategories } from '../services/api'

function Home() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        // Fetch products and categories in parallel
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ])

        // Handle API response structure
        // Some APIs return { data: [...] }, others return array directly
        const productsList =
          productsData.data?.products ||
          productsData.products ||
          productsData.data ||
          productsData ||
          []
        const categoriesList =
          categoriesData.data?.categories ||
          categoriesData.categories ||
          categoriesData.data ||
          categoriesData ||
          []

        setProducts(productsList.slice(0, 8)) // Show only first 8 products
        setCategories(categoriesList.slice(0, 6)) // Show only first 6 categories
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to load products. Please check your API configuration.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <Error message={error} />
  }

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category._id || category.id}
              to={`/products?category=${category._id || category.id}`}
              className="card text-center p-4 hover:scale-105 transition-transform"
            >
              <img
                src={
                  category.image ||
                  'https://via.placeholder.com/150x150?text=Category'
                }
                alt={category.name}
                className="w-full h-32 object-cover rounded mb-2"
              />
              <h3 className="font-semibold">{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-12 bg-gray-50">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link
            to="/products"
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
