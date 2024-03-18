import PropTypes from 'prop-types'
import ProductCard from './ProductCard'

export default function ProductList({ products, onAddToCart, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-allesgut-primary"></div>
        </div>
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-gray-500 text-lg">Keine Produkte gefunden</p>
          <p className="text-gray-400 text-sm mt-2">
            Versuchen Sie andere Suchbegriffe oder Filter
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Unsere Produkte</h2>
        <span className="text-sm text-gray-500">
          {products.length} {products.length === 1 ? 'Produkt' : 'Produkte'}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map(product => (
          <ProductCard
            key={product._id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  )
}

ProductList.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string,
      price: PropTypes.number.isRequired,
      image: PropTypes.string,
    })
  ).isRequired,
  onAddToCart: PropTypes.func.isRequired,
  loading: PropTypes.bool,
}

ProductList.defaultProps = {
  loading: false,
}

