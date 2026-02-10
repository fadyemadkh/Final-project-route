import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Loading from '../components/Loading'
import Error from '../components/Error'
import { getProductsByBrand, getBrands } from '../services/api'

function BrandDetails() {
  const { brandId } = useParams()
  const [products, setProducts] = useState([])
  const [brandName, setBrandName] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        // Fetch products by brand and brand info in parallel
        const [productsList, brandsData] = await Promise.all([
          getProductsByBrand(brandId),
          getBrands(),
        ])

        setProducts(productsList)

        // Get brand name for display
        const brands =
          brandsData.data?.brands ||
          brandsData.brands ||
          brandsData.data ||
          brandsData ||
          []
        const brand = brands.find(
          (b) => (b._id || b.id) === brandId
        )
        setBrandName(brand?.name || 'Brand')
      } catch (err) {
        console.error('Error fetching brand products:', err)
        setError('Failed to load products. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [brandId])

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <Error message={error} />
  }

  // Normalize product id for ProductCard (API may return _id)
  const normalizedProducts = products.map((product) => ({
    ...product,
    id: product._id || product.id,
  }))

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/brands"
        className="inline-block text-primary-600 hover:text-primary-700 font-semibold mb-6"
      >
        ← Back to Brands
      </Link>

      <h1 className="text-4xl font-bold mb-2">{brandName}</h1>
      <p className="text-gray-600 mb-8">
        {normalizedProducts.length} product
        {normalizedProducts.length !== 1 ? 's' : ''} found
      </p>

      {normalizedProducts.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-lg">
          <p className="text-xl text-gray-600">No products for this brand.</p>
          <Link to="/brands" className="btn-primary inline-block mt-4">
            Browse All Brands
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {normalizedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default BrandDetails
