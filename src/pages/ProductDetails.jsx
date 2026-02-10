import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Loading from '../components/Loading'
import Error from '../components/Error'
import { getProductById } from '../services/api'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true)
        setError(null)

        const data = await getProductById(id)

        // Handle API response structure
        const productData =
          data.data?.product || data.data || data.product || data

        setProduct(productData)

        // Set initial selected image
        if (productData.images && productData.images.length > 0) {
          setSelectedImage(0)
        }
      } catch (err) {
        console.error('Error fetching product:', err)
        setError('Failed to load product. Please check your API configuration.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity)
      // Optionally navigate to cart or show success message
    }
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1) {
      setQuantity(newQuantity)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error || !product) {
    return <Error message={error || 'Product not found'} />
  }

  const imageUrl =
    product.images?.[selectedImage] ||
    product.imageCover ||
    'https://via.placeholder.com/600x600?text=No+Image'

  const price = product.priceAfterDiscount || product.price || 0
  const originalPrice = product.priceAfterDiscount ? product.price : null

  const title = product.title || product.name || 'Untitled Product'
  const brandName = product.brand?.name || 'Unknown Brand'
  const category = product.category?.name || 'Uncategorized'
  const description = product.description || 'No description available.'

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-primary-600 hover:text-primary-700 font-semibold flex items-center"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    selectedImage === index
                      ? 'border-primary-600'
                      : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${title} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <p className="text-sm text-gray-500 mb-2">{brandName}</p>
          <h1 className="text-4xl font-bold mb-4">{title}</h1>
          <p className="text-gray-600 mb-4">{category}</p>

          <div className="mb-6">
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-3xl font-bold text-primary-600">
                EGP {price.toLocaleString()}
              </span>
              {originalPrice && (
                <span className="text-xl text-gray-400 line-through">
                  EGP {originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            {product.ratingsAverage && (
              <div className="flex items-center space-x-2">
                <span className="text-yellow-500">★</span>
                <span className="text-gray-600">
                  {product.ratingsAverage} ({product.ratingsQuantity || 0}{' '}
                  reviews)
                </span>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-700">{description}</p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Quantity</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg font-semibold"
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg font-semibold"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button onClick={handleAddToCart} className="btn-primary w-full mb-4">
            Add To Cart
          </button>

          <Link to="/cart" className="btn-secondary w-full block text-center">
            View Cart
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
