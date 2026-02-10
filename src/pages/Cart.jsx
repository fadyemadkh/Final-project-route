import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const REQUIRED_ADDRESS_FIELDS = ['fullName', 'phone', 'city', 'street', 'building']

function isAddressValid(address) {
  return REQUIRED_ADDRESS_FIELDS.every((field) => address[field]?.trim())
}

// Payment method options (Cash + Visa only)
const PAYMENT_METHODS = [
  {
    id: 'cash',
    name: 'Cash on Delivery',
    description: 'Pay when you receive your order',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: 'card',
    name: 'Visa / Credit Card',
    description: 'Pay securely with your card',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
]

function formatCardNumber(value) {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
  const matches = v.match(/\d{4,16}/g)
  const match = (matches && matches[0]) || ''
  const parts = []
  for (let i = 0, len = match.length; i < len; i += 4) parts.push(match.substring(i, i + 4))
  return parts.length ? parts.join(' ') : value
}

function formatExpiry(value) {
  const v = value.replace(/\D/g, '').slice(0, 4)
  if (v.length >= 2) return v.slice(0, 2) + '/' + v.slice(2)
  return v
}

function isCardValid(card) {
  if (!card.cardNumber?.replace(/\s/g, '').match(/^\d{13,19}$/)) return false
  if (!card.cardholderName?.trim()) return false
  const exp = card.expiry?.replace(/\s/g, '')
  const [mm, yy] = exp?.split('/') || []
  if (!mm || !yy || mm.length !== 2 || yy.length !== 2) return false
  const m = parseInt(mm, 10)
  const y = parseInt(yy, 10)
  if (m < 1 || m > 12) return false
  if (!/^\d{3,4}$/.test((card.cvv || '').replace(/\s/g, ''))) return false
  return true
}

function Cart() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const {
    cart,
    deliveryAddress,
    setDeliveryAddress,
    paymentMethod,
    setPaymentMethod,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    createOrder,
    SHIPPING_COST,
  } = useCart()
  const [addressErrors, setAddressErrors] = useState({})
  const [cardErrors, setCardErrors] = useState({})
  const [card, setCard] = useState(() => {
    const s = localStorage.getItem('shopMartCard')
    return s ? { ...JSON.parse(s) } : { cardNumber: '', cardholderName: '', expiry: '', cvv: '' }
  })

  const handleCardChange = (field, value) => {
    const next = { ...card }
    if (field === 'cardNumber') next.cardNumber = formatCardNumber(value)
    else if (field === 'expiry') next.expiry = formatExpiry(value)
    else next[field] = value
    setCard(next)
    localStorage.setItem('shopMartCard', JSON.stringify(next))
    if (cardErrors[field]) setCardErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleAddressChange = (field, value) => {
    setDeliveryAddress({ [field]: value })
    if (addressErrors[field]) {
      setAddressErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleCheckout = () => {
    if (!isAddressValid(deliveryAddress)) {
      const errors = {}
      REQUIRED_ADDRESS_FIELDS.forEach((field) => {
        if (!deliveryAddress[field]?.trim()) errors[field] = 'This field is required'
      })
      setAddressErrors(errors)
      setCardErrors({})
      return
    }
    setAddressErrors({})

    if (paymentMethod === 'card') {
      if (!isCardValid(card)) {
        const err = {}
        if (!card.cardNumber?.replace(/\s/g, '').match(/^\d{13,19}$/)) err.cardNumber = 'Enter a valid card number'
        if (!card.cardholderName?.trim()) err.cardholderName = 'Cardholder name is required'
        const [mm, yy] = (card.expiry || '').split('/')
        if (!mm || !yy || mm.length !== 2 || yy.length !== 2 || parseInt(mm, 10) < 1 || parseInt(mm, 10) > 12) {
          err.expiry = 'Enter valid MM/YY'
        }
        if (!/^\d{3,4}$/.test((card.cvv || '').replace(/\s/g, ''))) err.cvv = 'Enter valid CVV'
        setCardErrors(err)
        return
      }
    }
    setCardErrors({})

    if (!user) {
      alert('Please log in to checkout.')
      return
    }

    const order = createOrder(user)
    if (order) {
      alert(`Order placed successfully! Order ID: ${order.id}`)
      navigate('/orders')
    } else {
      alert('Could not create order. Please try again.')
    }
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-24 w-24 mx-auto text-gray-400 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link to="/products" className="btn-primary inline-block">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Shopping Cart</h1>
        <button
          onClick={clearCart}
          className="text-red-600 hover:text-red-700 font-semibold"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const imageUrl =
              item.imageCover ||
              item.images?.[0] ||
              'https://via.placeholder.com/200x200?text=No+Image'
            const price = item.priceAfterDiscount || item.price || 0
            const title = item.title || item.name || 'Untitled Product'

            return (
              <div key={item.id} className="card p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to={`/products/${item.id}`}
                    className="flex-shrink-0"
                  >
                    <img
                      src={imageUrl}
                      alt={title}
                      className="w-full sm:w-32 h-32 object-cover rounded"
                    />
                  </Link>

                  <div className="flex-grow">
                    <Link
                      to={`/products/${item.id}`}
                      className="text-lg font-semibold hover:text-primary-600 mb-2 block"
                    >
                      {title}
                    </Link>
                    <p className="text-gray-600 mb-4">
                      {item.brand?.name || 'Unknown Brand'}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded font-semibold"
                        >
                          -
                        </button>
                        <span className="text-lg font-semibold w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded font-semibold"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xl font-bold text-primary-600">
                          EGP {(price * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          EGP {price.toLocaleString()} each
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="mt-4 text-red-600 hover:text-red-700 font-semibold text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            {/* Delivery Address Form */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Delivery Address</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={deliveryAddress.fullName}
                    onChange={(e) => handleAddressChange('fullName', e.target.value)}
                    placeholder="John Doe"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${addressErrors.fullName ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addressErrors.fullName && <p className="text-red-500 text-xs mt-1">{addressErrors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    value={deliveryAddress.phone}
                    onChange={(e) => handleAddressChange('phone', e.target.value)}
                    placeholder="01XXXXXXXXX"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${addressErrors.phone ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addressErrors.phone && <p className="text-red-500 text-xs mt-1">{addressErrors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    value={deliveryAddress.city}
                    onChange={(e) => handleAddressChange('city', e.target.value)}
                    placeholder="Cairo"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${addressErrors.city ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addressErrors.city && <p className="text-red-500 text-xs mt-1">{addressErrors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street *</label>
                  <input
                    type="text"
                    value={deliveryAddress.street}
                    onChange={(e) => handleAddressChange('street', e.target.value)}
                    placeholder="123 Main Street"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${addressErrors.street ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addressErrors.street && <p className="text-red-500 text-xs mt-1">{addressErrors.street}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Building *</label>
                  <input
                    type="text"
                    value={deliveryAddress.building}
                    onChange={(e) => handleAddressChange('building', e.target.value)}
                    placeholder="Apt 4B"
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${addressErrors.building ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {addressErrors.building && <p className="text-red-500 text-xs mt-1">{addressErrors.building}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
                  <textarea
                    value={deliveryAddress.notes}
                    onChange={(e) => handleAddressChange('notes', e.target.value)}
                    placeholder="Delivery instructions..."
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">
                  EGP {getTotalPrice().toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">EGP {(SHIPPING_COST ?? 50).toFixed(2)}</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary-600">
                  EGP {(getTotalPrice() + SHIPPING_COST).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Payment Method</h3>
              <div className="space-y-2">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                      paymentMethod === method.id
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="mt-1 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-primary-600 flex-shrink-0">{method.icon}</span>
                    <div>
                      <p className="font-medium text-gray-900">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>
                  </label>
                ))}
              </div>

              {/* Visa / Card inputs */}
              {paymentMethod === 'card' && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Card Number *</label>
                    <input
                      type="text"
                      value={card.cardNumber}
                      onChange={(e) => handleCardChange('cardNumber', e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${cardErrors.cardNumber ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {cardErrors.cardNumber && <p className="text-red-500 text-xs mt-1">{cardErrors.cardNumber}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name *</label>
                    <input
                      type="text"
                      value={card.cardholderName}
                      onChange={(e) => handleCardChange('cardholderName', e.target.value)}
                      placeholder="John Doe"
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${cardErrors.cardholderName ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {cardErrors.cardholderName && <p className="text-red-500 text-xs mt-1">{cardErrors.cardholderName}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry (MM/YY) *</label>
                      <input
                        type="text"
                        value={card.expiry}
                        onChange={(e) => handleCardChange('expiry', e.target.value)}
                        placeholder="MM/YY"
                        maxLength={5}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${cardErrors.expiry ? 'border-red-500' : 'border-gray-300'}`}
                      />
                      {cardErrors.expiry && <p className="text-red-500 text-xs mt-1">{cardErrors.expiry}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV *</label>
                      <input
                        type="password"
                        value={card.cvv}
                        onChange={(e) => handleCardChange('cvv', e.target.value)}
                        placeholder="123"
                        maxLength={4}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${cardErrors.cvv ? 'border-red-500' : 'border-gray-300'}`}
                      />
                      {cardErrors.cvv && <p className="text-red-500 text-xs mt-1">{cardErrors.cvv}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Address Summary - shown when address is valid */}
            {isAddressValid(deliveryAddress) && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-800 mb-2">Delivery To</h3>
                <p className="text-gray-700">{deliveryAddress.fullName}</p>
                <p className="text-gray-600 text-sm">{deliveryAddress.phone}</p>
                <p className="text-gray-600 text-sm">
                  {[deliveryAddress.street, deliveryAddress.building, deliveryAddress.city].filter(Boolean).join(', ')}
                </p>
                {deliveryAddress.notes?.trim() && (
                  <p className="text-gray-500 text-sm mt-1 italic">Note: {deliveryAddress.notes}</p>
                )}
              </div>
            )}

            <button
              className="btn-primary w-full mb-4"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
            <Link
              to="/products"
              className="btn-secondary w-full block text-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
