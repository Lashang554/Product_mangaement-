import React from 'react'
import { useParams, Link } from 'react-router'

const ProductDetails = () => {
  const { name } = useParams()
  const products = JSON.parse(localStorage.getItem('products') || '[]')
  const product = products.find(p => (p?.name || '').toLowerCase() === decodeURIComponent(name).toLowerCase())

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    {/* //     <div className="text-center">
    //       <h1 className="text-2xl font-semibold text-gray-800 mb-2">Product not found</h1>
    //       <p className="text-gray-600 mb-6">We couldn't find a product named "{name}".</p>
    //       <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-medium">← Back to Products</Link>
    //     </div> */}
    //   </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-medium">← Back</Link>

        <div className="bg-white shadow-md rounded-lg overflow-hidden mt-6">
          <img src={product.image} alt={product.name} className="w-full h-80 object-cover" />
          <div className="p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.name}</h1>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails


