import PropTypes from 'prop-types'

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const handleIncrement = () => {
    onUpdateQuantity(item._id, item.quantity + 1)
  }

  const handleDecrement = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item._id, item.quantity - 1)
    }
  }

  const productName = item.product?.name || 'Product'

  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 truncate">
          {productName}
        </h4>
        <p className="text-sm text-gray-600">
          €{item.price.toFixed(2)} × {item.quantity}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleDecrement}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded transition-colors"
          aria-label="Decrease quantity"
        >
          −
        </button>
        
        <span className="w-8 text-center font-semibold">
          {item.quantity}
        </span>
        
        <button
          onClick={handleIncrement}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded transition-colors"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="font-bold text-allesgut-primary">
          €{(item.price * item.quantity).toFixed(2)}
        </span>
        
        <button
          onClick={() => onRemove(item._id)}
          className="text-red-600 hover:text-red-800 text-sm transition-colors"
          aria-label="Remove item"
        >
          Entfernen
        </button>
      </div>
    </div>
  )
}

CartItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    product: PropTypes.object,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
}

