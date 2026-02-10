import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

function Orders() {
  const { user, isAuthenticated } = useAuth()
  const { getUserOrders } = useCart()

  const orders = isAuthenticated && user ? getUserOrders(user) : []

  if (!isAuthenticated || !user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">My Orders</h1>
        <div className="card p-12 text-center">
          <p className="text-gray-600 mb-4">Please log in to view your orders.</p>
          <Link to="/login" className="btn-primary inline-block">
            Log In
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-600 mb-4">You haven&apos;t placed any orders yet.</p>
          <Link to="/products" className="btn-primary inline-block">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const date = order.createdAt
              ? new Date(order.createdAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : '-'
            const statusClass =
              order.status === 'Delivered'
                ? 'bg-green-100 text-green-800'
                : order.status === 'Shipped'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-amber-100 text-amber-800'

            return (
              <div key={order.id} className="card p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="font-mono font-semibold text-gray-900">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="font-semibold text-gray-900">{date}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total</p>
                    <p className="font-bold text-primary-600">
                      EGP {Number(order.totalPrice ?? 0).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${statusClass}`}>
                      {order.status || 'Pending'}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Products</p>
                  <div className="space-y-2">
                    {order.products?.map((product) => {
                      const imageUrl =
                        product.imageCover ||
                        product.images?.[0] ||
                        'https://via.placeholder.com/80x80?text=No+Image'
                      const title = product.title || product.name || 'Untitled Product'
                      const price = product.price ?? 0
                      const qty = product.quantity ?? 1

                      return (
                        <div
                          key={`${order.id}-${product.id}-${product.quantity}`}
                          className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                        >
                          <img
                            src={imageUrl}
                            alt={title}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-grow">
                            <p className="font-medium text-gray-900">{title}</p>
                            <p className="text-sm text-gray-500">
                              {product.brand?.name || 'Unknown Brand'} · Qty: {qty} × EGP {price.toLocaleString()}
                            </p>
                          </div>
                          <p className="font-semibold text-primary-600">
                            EGP {(price * qty).toLocaleString()}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
                  <p>
                    <span className="font-medium">Delivery:</span>{' '}
                    {order.deliveryAddress?.fullName}, {order.deliveryAddress?.phone},{' '}
                    {[order.deliveryAddress?.street, order.deliveryAddress?.building, order.deliveryAddress?.city]
                      .filter(Boolean)
                      .join(', ')}
                  </p>
                  <p>
                    <span className="font-medium">Payment:</span>{' '}
                    {order.paymentMethod === 'card' ? 'Visa / Credit Card' : 'Cash on Delivery'}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Orders
