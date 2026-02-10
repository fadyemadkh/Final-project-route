import axios from 'axios'

// Single axios instance - baseURL already includes /api/v1
export const api = axios.create({
  baseURL: 'https://ecommerce.routemisr.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
})

// ============ AUTH ============

const extractErrorMessage = (error, fallbackMessage) => {
  const errorData = error.response?.data
  return (
    errorData?.message ||
    errorData?.errors?.msg ||
    (errorData?.errors &&
      typeof errorData.errors === 'object' &&
      Object.values(errorData.errors).flat().join(', ')) ||
    fallbackMessage
  )
}

export const login = async (email, password) => {
  try {
    const res = await api.post('/auth/signin', { email, password })
    console.log('Login success:', res.data)
    localStorage.setItem('token', res.data.token)
    return res.data
  } catch (error) {
    console.log('Login error:', error.response?.data)
    throw new Error(extractErrorMessage(error, 'Login failed'))
  }
}

export const signup = async (userData) => {
  try {
    const res = await api.post('/auth/signup', userData)
    console.log('Signup success:', res.data)
    localStorage.setItem('token', res.data.token)
    return res.data
  } catch (error) {
    console.log('Signup error:', error.response?.data)
    throw new Error(extractErrorMessage(error, 'Signup failed'))
  }
}

// Forgot password
export const forgotPassword = async (email) => {
  try {
    const res = await api.post('/auth/forgotPasswords', { email })
    console.log('Forgot password success:', res.data)
    return res.data
  } catch (error) {
    console.log('Forgot password error:', error.response?.data)
    throw new Error(extractErrorMessage(error, 'Failed to send reset link'))
  }
}

// Reset password using reset token (token usually comes from email link)
export const resetPassword = async (token, newPassword) => {
  try {
    const res = await api.put('/auth/resetPassword', {
      resetCode: token,
      newPassword,
    })
    console.log('Reset password success:', res.data)
    return res.data
  } catch (error) {
    console.log('Reset password error:', error.response?.data)
    throw new Error(extractErrorMessage(error, 'Failed to reset password'))
  }
}

export const changePassword = async (currentPassword, newPassword) => {
  const stored = JSON.parse(localStorage.getItem('shopMartAuth'))
  if (!stored?.token) throw new Error('User not logged in')

  return axios.put(
    'https://ecommerce.routemisr.com/api/v1/users/changeMyPassword',
    {
      currentPassword: currentPassword,
      password: newPassword,
      rePassword: newPassword,  // ✅ this fixes the 500 error
    },
    {
      headers: {
        token: stored.token,      // ✅ API expects 'token' header
      },
    }
  )
}


// ============ PRODUCTS ============

export const getProducts = () => api.get('/products').then((res) => res.data)

export const getProductById = (id) =>
  api.get(`/products/${id}`).then((res) => res.data)

export const getProductsByBrand = async (brandId) => {
  const res = await api.get('/products')
  const data = res.data?.data
  const products = Array.isArray(data) ? data : data?.products ?? []
  return products.filter((product) => product.brand?._id === brandId)
}

// ============ BRANDS ============

export const getBrands = () => api.get('/brands').then((res) => res.data)

// ============ CATEGORIES ============

export const getCategories = () => api.get('/categories').then((res) => res.data)

// ============ ORDERS ============

export const getOrders = (token) => {
  return api
    .get('/orders', { headers: { Authorization: `Bearer ${token}` } })
    .then((res) => res.data)
}


export default {
  api,
  login,
  signup,
  forgotPassword,
  resetPassword,
  changePassword,
  getProducts,
  getProductById,
  getProductsByBrand,
  getBrands,
  getCategories,
  getOrders,
}
