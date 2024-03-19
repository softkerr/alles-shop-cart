import { useState } from 'react'
import PropTypes from 'prop-types'
import { useRouter } from 'next/router'
import CartItem from './CartItem'

export default function Cart({ cart, onUpdateQuantity, onRemoveItem, onApplyCoupon, onRemoveCoupon }) {
  const router = useRouter()
  const [couponCode, setCouponCode] = useState('')
  const [applyingCoupon, setApplyingCoupon] = useState(false)

  const { items = [], subtotal = 0, discount = 0, total = 0, itemCount = 0, appliedCoupon } = cart

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return
    
    setApplyingCoupon(true)
    try {
      await onApplyCoupon(couponCode)
      setCouponCode('')
    } finally {
      setApplyingCoupon(false)
    }
  }

  const handleCheckout = () => {
    router.push('/checkout')
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">
        Warenkorb
        {itemCount > 0 && (
          <span className="ml-2 text-sm font-normal text-gray-600">
            ({itemCount} {itemCount === 1 ? 'Artikel' : 'Artikel'})
          </span>
        )}
      </h2>

      {items.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-500">Ihr Warenkorb ist leer</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
            {items.map(item => (
              <CartItem
                key={item._id}
                item={item}
                onUpdateQuantity={onUpdateQuantity}
                onRemove={onRemoveItem}
              />
            ))}
          </div>

          {/* Coupon Section */}
          <div className="border-t pt-4 mb-4">
            {appliedCoupon ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-800">
                    Gutschein: {appliedCoupon.code}
                  </p>
                  <p className="text-xs text-green-600">
                    {appliedCoupon.discountPercentage}% Rabatt
                  </p>
                </div>
                <button
                  onClick={onRemoveCoupon}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Entfernen
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Gutscheincode"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleApplyCoupon()}
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={!couponCode.trim() || applyingCoupon}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {applyingCoupon ? '...' : 'Anwenden'}
                </button>
              </div>
            )}
          </div>

          {/* Pricing Summary */}
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Zwischensumme:</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-600 font-medium">
                <span>Rabatt:</span>
                <span>-€{discount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between items-center pt-2 border-t">
              <span className="text-lg font-semibold text-gray-800">
                Gesamtpreis:
              </span>
              <span className="text-2xl font-bold text-allesgut-primary">
                €{total.toFixed(2)}
              </span>
            </div>
          </div>

          <button 
            onClick={handleCheckout}
            className="w-full btn-primary text-lg py-3 mt-4"
          >
            Zur Kasse
          </button>

          <p className="text-xs text-gray-500 text-center mt-3">
            Versandkosten werden an der Kasse berechnet
          </p>
        </>
      )}
    </div>
  )
}

Cart.propTypes = {
  cart: PropTypes.shape({
    items: PropTypes.arrayOf(
      PropTypes.shape({
        _id: PropTypes.string.isRequired,
        product: PropTypes.object.isRequired,
        quantity: PropTypes.number.isRequired,
        price: PropTypes.number.isRequired,
      })
    ),
    subtotal: PropTypes.number,
    discount: PropTypes.number,
    total: PropTypes.number,
    itemCount: PropTypes.number,
    appliedCoupon: PropTypes.shape({
      code: PropTypes.string,
      discountPercentage: PropTypes.number,
    }),
  }).isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onRemoveItem: PropTypes.func.isRequired,
  onApplyCoupon: PropTypes.func.isRequired,
  onRemoveCoupon: PropTypes.func.isRequired,
}

