import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Loading from '../components/Loading'
import Error from '../components/Error'
import { getBrands } from '../services/api'

function Brands() {
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        const brandsData = await getBrands()

        // Handle API response structure
        const brandsList =
          brandsData.data?.brands ||
          brandsData.brands ||
          brandsData.data ||
          brandsData ||
          []

        setBrands(brandsList)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to load brands. Please check your API configuration.')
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
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Brands</h1>

      {/* Brands Grid - Links navigate to /brands/:brandId */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {brands.map((brand) => {
          const brandId = brand._id || brand.id
          return (
            <Link
              key={brandId}
              to={`/brands/${brandId}`}
              className="card p-6 text-center transition-all hover:scale-105 hover:shadow-lg"
            >
              <img
                src={
                  brand.image ||
                  'https://via.placeholder.com/150x150?text=Brand'
                }
                alt={brand.name}
                className="w-full h-32 object-contain mb-4"
              />
              <h3 className="font-semibold text-lg">{brand.name}</h3>
              <p className="text-sm text-gray-500 mt-1">View products →</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default Brands
