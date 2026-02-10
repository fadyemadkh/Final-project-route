import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import ProductCard from '../components/ProductCard'

function Wishlist() {
  const { wishlist } = useWishlist()

  if (!wishlist.length) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="card p-12 text-center max-w-xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Wishlist</h1>
          <p className="text-gray-600 mb-6">
            Your wishlist is empty.
          </p>
          <Link to="/products" className="btn-primary inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Wishlist

