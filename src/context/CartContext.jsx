import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

const DEFAULT_ADDRESS = {
  fullName: '',
  phone: '',
  city: '',
  street: '',
  building: '',
  notes: '',
}

const ADDRESS_STORAGE_KEY = 'shopMartDeliveryAddress'
const PAYMENT_METHOD_STORAGE_KEY = 'shopMartPaymentMethod'
const ORDERS_STORAGE_KEY = 'shopMartOrders'

function generateOrderId() {
  return `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export function CartProvider({ children }) {
  // Load cart from localStorage on mount
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('shopMartCart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Load delivery address from localStorage on mount
  const [deliveryAddress, setDeliveryAddressState] = useState(() => {
    const saved = localStorage.getItem(ADDRESS_STORAGE_KEY)
    return saved ? { ...DEFAULT_ADDRESS, ...JSON.parse(saved) } : { ...DEFAULT_ADDRESS }
  })

  // Load payment method from localStorage on mount
  const [paymentMethod, setPaymentMethodState] = useState(() => {
    const saved = localStorage.getItem(PAYMENT_METHOD_STORAGE_KEY)
    return saved === 'card' || saved === 'cash' ? saved : 'cash'
  })

  const setPaymentMethod = (method) => {
    setPaymentMethodState(method)
  }

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('shopMartCart', JSON.stringify(cart))
  }, [cart])

  // Save delivery address to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(ADDRESS_STORAGE_KEY, JSON.stringify(deliveryAddress))
  }, [deliveryAddress])

  // Save payment method to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(PAYMENT_METHOD_STORAGE_KEY, paymentMethod)
  }, [paymentMethod])

  const setDeliveryAddress = (address) => {
    setDeliveryAddressState((prev) => ({ ...prev, ...address }))
  }

  /**
   * Add item to cart
   * @param {Object} product - Product object to add
   * @param {number} quantity - Quantity to add (default: 1)
   */
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id)
      
      if (existingItem) {
        // If item exists, update quantity
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        // If item doesn't exist, add new item
        return [...prevCart, { ...product, quantity }]
      }
    })
  }

  /**
   * Remove item from cart
   * @param {string} productId - Product ID to remove
   */
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId))
  }

  /**
   * Update item quantity in cart
   * @param {string} productId - Product ID
   * @param {number} quantity - New quantity
   */
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  /**
   * Clear entire cart
   */
  const clearCart = () => {
    setCart([])
  }

  /**
   * Calculate total items in cart
   */
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  /**
   * Calculate total price of cart
   */
  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const price = item.price || item.priceAfterDiscount || 0
      return total + price * item.quantity
    }, 0)
  }

  const SHIPPING_COST = 50

  /**
   * Create order from current cart and save per user. Clears cart only on success.
   * @param {Object} user - Logged-in user from AuthContext (must have _id or id)
   * @returns {Object|null} Created order or null if user/cart invalid
   */
  const createOrder = (user) => {
    if (!user) return null
    if (cart.length === 0) return null

    const userId = user._id || user.id || user.email
    const totalPrice = getTotalPrice() + SHIPPING_COST

    const order = {
      id: generateOrderId(),
      createdAt: new Date().toISOString(),
      products: cart.map((item) => ({
        id: item.id,
        title: item.title || item.name || 'Untitled Product',
        imageCover: item.imageCover,
        images: item.images,
        brand: item.brand,
        price: item.priceAfterDiscount || item.price || 0,
        quantity: item.quantity,
      })),
      totalPrice,
      deliveryAddress: { ...deliveryAddress },
      paymentMethod,
      status: 'Pending',
      userId,
    }

    const all = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '{}')
    all[userId] = [...(all[userId] || []), order]
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(all))

    clearCart()
    return order
  }

  /**
   * Get orders for a user from localStorage
   * @param {Object} user - Logged-in user (must have _id or id)
   * @returns {Array} User's orders (newest first)
   */
  const getUserOrders = (user) => {
    if (!user) return []
const userId = user._id || user.id || user.email
if (!userId) return []
    const all = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '{}')
    const list = all[userId] || []
    return [...list].reverse()
  }

  const value = {
    cart,
    deliveryAddress,
    setDeliveryAddress,
    paymentMethod,
    setPaymentMethod,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    SHIPPING_COST,
    createOrder,
    getUserOrders,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
