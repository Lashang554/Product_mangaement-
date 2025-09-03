import React, { useState } from 'react'
import AddProduct from '../components/home/AddProduct'
import { Link } from 'react-router'

const Home = () => {

  const defaultProducts = [
    // {
    //   name: 'Apple',
    //   description: 'best apple',
    //   image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYnc4owRRH-m0i5-4t-xyiRMvzvhu-QAVF_g&s',
    // },
   
  ]

  const [products, setProducts] = useState(() => {
    // Check localStorage first, then use defaults
    const savedProducts = localStorage.getItem('products')
    if (savedProducts) {
      try {
        const parsed = JSON.parse(savedProducts)
        if (Array.isArray(parsed)) return parsed
      } catch {}
    }
    // Seed localStorage with defaults if empty
    localStorage.setItem('products', JSON.stringify(defaultProducts))
    return defaultProducts
  })

  const addNewProduct = (newProduct) => {
    // Create updated products array with new product
    const updatedProducts = [...products, newProduct]
    
    // Update state
    setProducts(updatedProducts)
    
    // Save to localStorage
    localStorage.setItem('products', JSON.stringify(updatedProducts))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Product Management</h1>
              <p className="text-gray-600 mt-1">Manage your products efficiently</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Add Product Section */}
        <div className="mb-8">
          <AddProduct onAddProduct={addNewProduct}/>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products?.map((data, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <Link to={`/product/${encodeURIComponent((data?.name || '').trim())}`}>
                  <img 
                    src={data?.image} 
                    alt={data?.name}
                    className="w-full h-48 object-cover cursor-pointer"
                  />
                </Link>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{data?.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-3">{data?.description}</p>
                
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products yet</h3>
            <p className="text-gray-500">Get started by adding your first product above.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home