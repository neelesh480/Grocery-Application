const SAMPLE_PRODUCTS = [
  // Fruits
  { id: 1, name: 'Apples (1kg)', price: 3.99, image: 'https://via.placeholder.com/400x300?text=Apples', discountPercentage: 10, stockQuantity: 50, isNew: true, categoryName: 'Fruits' },
  { id: 2, name: 'Bananas (1kg)', price: 1.99, image: 'https://via.placeholder.com/400x300?text=Bananas', discountPercentage: 0, stockQuantity: 4, isNew: false, categoryName: 'Fruits' },
  { id: 'f-pine', name: 'Pineapple', price: 2.49, image: 'https://via.placeholder.com/400x300?text=Pineapple', discountPercentage: 0, stockQuantity: 20, categoryName: 'Fruits' },
  { id: 'f-kiwi', name: 'Kiwi (4 pcs)', price: 1.79, image: 'https://via.placeholder.com/400x300?text=Kiwi', discountPercentage: 15, stockQuantity: 30, categoryName: 'Fruits' },
  { id: 'f-strawberry', name: 'Strawberry (250g)', price: 4.99, image: 'https://via.placeholder.com/400x300?text=Strawberry', discountPercentage: 0, stockQuantity: 15, categoryName: 'Fruits' },

  // Vegetables
  { id: 'v-tomato', name: 'Tomatoes (1kg)', price: 2.99, image: 'https://via.placeholder.com/400x300?text=Tomatoes', discountPercentage: 5, stockQuantity: 40, categoryName: 'Vegetables' },
  { id: 'v-carrot', name: 'Carrots (1kg)', price: 1.49, image: 'https://via.placeholder.com/400x300?text=Carrots', discountPercentage: 0, stockQuantity: 60, categoryName: 'Vegetables' },
  { id: 'v-broccoli', name: 'Broccoli', price: 1.99, image: 'https://via.placeholder.com/400x300?text=Broccoli', discountPercentage: 20, stockQuantity: 25, categoryName: 'Vegetables' },

  // Dairy
  { id: 3, name: 'Milk (1L)', price: 0.99, image: 'https://via.placeholder.com/400x300?text=Milk', discountPercentage: 5, stockQuantity: 100, isNew: false, categoryName: 'Dairy' },
  { id: 'd-cheese', name: 'Cheddar Cheese (200g)', price: 4.50, image: 'https://via.placeholder.com/400x300?text=Cheese', discountPercentage: 0, stockQuantity: 80, categoryName: 'Dairy' },
  { id: 'd-yogurt', name: 'Yogurt (500g)', price: 2.20, image: 'https://via.placeholder.com/400x300?text=Yogurt', discountPercentage: 10, stockQuantity: 70, categoryName: 'Dairy' },

  // Snacks
  { id: 's-chips', name: 'Potato Chips (Large Bag)', price: 3.49, image: 'https://via.placeholder.com/400x300?text=Chips', discountPercentage: 0, stockQuantity: 120, categoryName: 'Snacks' },
  { id: 's-pretzels', name: 'Pretzels (500g)', price: 2.99, image: 'https://via.placeholder.com/400x300?text=Pretzels', discountPercentage: 10, stockQuantity: 90, categoryName: 'Snacks' },
  { id: 's-cookies', name: 'Chocolate Chip Cookies', price: 5.99, image: 'https://via.placeholder.com/400x300?text=Cookies', discountPercentage: 0, stockQuantity: 75, categoryName: 'Snacks' },
]

export default SAMPLE_PRODUCTS
