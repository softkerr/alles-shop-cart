import PropTypes from 'prop-types'
import Image from 'next/image'

export default function ProductCard({ product, onAddToCart }) {
  const hasDiscount = product.discount?.active && product.discount?.percentage > 0
  const isOutOfStock = product.stock === 0
  const isLowStock = product.stock > 0 && product.stock < 10

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow relative">
      {hasDiscount && (
        <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10">
          -{product.discount.percentage}%
        </div>
      )}

      {isOutOfStock && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <span className="bg-white text-red-600 px-4 py-2 rounded-lg font-bold">
            Ausverkauft
          </span>
        </div>
      )}
      
      <div className="relative h-48 bg-gray-100">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <span className="text-gray-400 text-4xl">🧴</span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>
        
        {product.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
        )}

        {/* Ratings */}
        {product.ratings && product.ratings.count > 0 && (
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center">
              <span className="text-yellow-400">★</span>
              <span className="text-sm font-medium ml-1">
                {product.ratings.average.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              ({product.ratings.count} Bewertungen)
            </span>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-3">
          <div>
            {hasDiscount ? (
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-allesgut-primary">
                  €{product.finalPrice.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  €{product.price.toFixed(2)}
                </span>
              </div>
            ) : (
              <span className="text-2xl font-bold text-allesgut-primary">
                €{product.price.toFixed(2)}
              </span>
            )}
          </div>
          
          <button
            onClick={() => onAddToCart(product)}
            disabled={isOutOfStock}
            className={`btn-primary ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            In den Warenkorb
          </button>
        </div>

        <div className="flex items-center justify-between text-sm">
          {product.volume && (
            <p className="text-gray-500">
              Inhalt: {product.volume}
            </p>
          )}
          {isLowStock && !isOutOfStock && (
            <p className="text-orange-600 font-medium">
              Nur noch {product.stock} verfügbar
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
    finalPrice: PropTypes.number,
    image: PropTypes.string,
    volume: PropTypes.string,
    stock: PropTypes.number,
    discount: PropTypes.shape({
      active: PropTypes.bool,
      percentage: PropTypes.number,
    }),
    ratings: PropTypes.shape({
      average: PropTypes.number,
      count: PropTypes.number,
    }),
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired,
}

