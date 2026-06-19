import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'
import { formatCurrency, formatDate } from '../utils/format'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { add } = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewMessage, setReviewMessage] = useState(null)

  useEffect(() => {
    let mounted = true
    async function fetchProduct() {
      try {
        const data = await api.getProductById(id)
        if (mounted) {
          setProduct(data)
          setLoading(false)
        }
      } catch (err) {
        if (mounted) {
          setError(err.message)
          setLoading(false)
        }
      }
    }
    fetchProduct()
    return () => { mounted = false }
  }, [id])

  const handleAddToCart = () => {
    if (!product) return
    add({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      currency: 'INR' // Assuming INR for now, or get from product/config
    })
    navigate('/cart')
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    setReviewMessage(null)
    const token = localStorage.getItem('authToken')
    if (!token) {
      setReviewMessage('You must be logged in to submit a review.')
      return
    }

    if (reviewRating === 0) {
      setReviewMessage('Please provide a rating.')
      return
    }
    if (reviewText.trim() === '') {
      setReviewMessage('Please write a comment for your review.')
      return
    }

    try {
      await api.submitReview(product.id, reviewRating, reviewText, token)
      setReviewMessage('Review submitted successfully!')
      setReviewText('')
      setReviewRating(0)
      // Re-fetch product to update reviews
      const updatedProduct = await api.getProductById(id)
      setProduct(updatedProduct)
    } catch (err) {
      setReviewMessage('Failed to submit review: ' + err.message)
    }
  }

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <svg key={`full-${i}`} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        {halfStar && (
          <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            <defs>
              <linearGradient id="half-star-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="50%" stopColor="#d1d5db" />
              </linearGradient>
            </defs>
          </svg>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <svg key={`empty-${i}`} className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    );
  };

  if (loading) return <div className="text-center py-10">Loading product details...</div>
  if (error) return <div className="text-center py-10 text-red-600">Error: {error}</div>
  if (!product) return <div className="text-center py-10">Product not found.</div>

  const price = Number(product.price || 0)
  const discount = product.discountPercentage || 0
  const originalPrice = discount > 0 ? price / (1 - discount / 100) : price

  return (
    <section className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="flex justify-center items-center">
          <img src={product.imageUrl} alt={product.name} className="max-w-full h-auto rounded-lg shadow-md" />
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-gray-600 text-lg mb-4">{product.description}</p>

          {/* Rating */}
          <div className="flex items-center mb-4">
            {renderStars(product.averageRating)}
            <span className="ml-2 text-gray-700">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold text-green-600">{formatCurrency(price, 'en-IN', 'INR')}</span>
            {discount > 0 && (
              <span className="text-xl text-gray-500 line-through">{formatCurrency(originalPrice, 'en-IN', 'INR')}</span>
            )}
            {discount > 0 && (
              <span className="text-lg font-semibold text-red-500">{discount}% OFF</span>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-l-lg"
              >
                -
              </button>
              <span className="px-4 py-2 text-lg font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(prev => prev + 1)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-r-lg"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white text-xl font-semibold py-3 rounded-lg shadow-md hover:bg-blue-700 transition-colors"
            >
              Add to Cart
            </button>
          </div>

          {/* Long Description */}
          {product.longDescription && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">About this product</h3>
              <p className="text-gray-700 leading-relaxed">{product.longDescription}</p>
            </div>
          )}

          {/* Stock Info */}
          <p className={`text-sm font-medium ${product.stockQuantity > 10 ? 'text-green-600' : product.stockQuantity > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
            {product.stockQuantity > 0 ? `In Stock: ${product.stockQuantity} ${product.unit}` : 'Out of Stock'}
          </p>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12 border-t pt-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Customer Reviews</h2>

        {/* Review Submission Form */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Submit Your Review</h3>
          <form onSubmit={handleReviewSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2">Your Rating:</label>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className={`w-8 h-8 cursor-pointer ${star <= reviewRating ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    onClick={() => setReviewRating(star)}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.539 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.565-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <label htmlFor="reviewComment" className="block text-gray-700 text-sm font-bold mb-2">Your Comment:</label>
              <textarea
                id="reviewComment"
                rows="4"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Share your thoughts on this product..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              ></textarea>
            </div>
            {reviewMessage && (
              <p className={`text-sm mb-4 ${reviewMessage.includes('successfully') ? 'text-green-600' : 'text-red-600'}`}>
                {reviewMessage}
              </p>
            )}
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline"
            >
              Submit Review
            </button>
          </form>
        </div>

        {/* Existing Reviews */}
        {product.productReviews && product.productReviews.length > 0 ? (
          <div className="space-y-6">
            {product.productReviews.map((review) => (
              <div key={review.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-center mb-2">
                  {renderStars(review.rating)}
                  <span className="ml-3 font-semibold text-gray-800">{review.userName}</span>
                  <span className="ml-auto text-sm text-gray-500">{formatDate(review.createdAt)}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
        )}
      </div>
    </section>
  )
}

export default ProductDetails
