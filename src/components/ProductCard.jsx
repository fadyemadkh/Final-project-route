import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { isInWishlist, toggleWishlist } = useWishlist()

  // Handle product image - use cover image or fallback
  const imageUrl =
    product.imageCover ||
    product.images?.[0] ||
    'https://via.placeholder.com/300x300?text=No+Image'

  // Handle product price - use priceAfterDiscount if available, otherwise price
  const price = product.priceAfterDiscount || product.price || 0
  const originalPrice = product.priceAfterDiscount ? product.price : null

  // Handle product title
  const title = product.title || product.name || 'Untitled Product'

  // Handle brand name
  const brandName = product.brand?.name || 'Unknown Brand'

  // Handle category
  const category = product.category?.name || 'Uncategorized'

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
  }

  const handleToggleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
  }

  const inWishlist = isInWishlist(product.id)

  return (
    <Link to={`/products/${product.id}`} className="card group">
      <div className="relative overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {originalPrice && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            Sale
          </span>
        )}

        <button
          onClick={handleToggleWishlist}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2 left-2 bg-white/90 hover:bg-white rounded-full p-2 shadow-md transition-colors"
        >
          {inWishlist ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-red-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 18.657l-6.828-6.829a4 4 0 010-5.656z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z"
              />
            </svg>
          )}
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{brandName}</p>
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-3">{category}</p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-primary-600">
              EGP {price.toLocaleString()}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                EGP {originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          className="w-full btn-primary"
        >
          Add To Cart
        </button>
      </div>
    </Link>
  )
}

export default ProductCard
