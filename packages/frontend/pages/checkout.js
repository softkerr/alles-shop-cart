import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { toast, Toaster } from 'react-hot-toast'
import { cartAPI, ordersAPI } from '../lib/api'

export default function Checkout() {
  const router = useRouter()
  const [cart, setCart] = useState({ items: [], subtotal: 0, total: 0 })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    postalCode: '',
    notes: '',
  })

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const data = await cartAPI.get()
      setCart(data)
      
      if (data.items.length === 0) {
        toast.error('Ihr Warenkorb ist leer')
        setTimeout(() => router.push('/'), 2000)
      }
    } catch (err) {
      toast.error('Fehler beim Laden des Warenkorbs')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (cart.items.length === 0) {
      toast.error('Ihr Warenkorb ist leer')
      return
    }

    setSubmitting(true)

    try {
      const orderData = {
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: {
            street: formData.street,
            city: formData.city,
            postalCode: formData.postalCode,
            country: 'Germany',
          },
        },
        notes: formData.notes,
      }

      const response = await ordersAPI.checkout(orderData)
      
      toast.success('Bestellung erfolgreich aufgegeben!')
      
      // Redirect to success page
      setTimeout(() => {
        router.push(`/order-success?orderNumber=${response.order.orderNumber}`)
      }, 1500)
    } catch (err) {
      toast.error(err.message || 'Fehler bei der Bestellung')
    } finally {
      setSubmitting(false)
    }
  }

  const shipping = cart.subtotal - cart.discount >= 50 ? 0 : 4.99
  const tax = (cart.subtotal - cart.discount) * 0.19
  const finalTotal = cart.total + shipping + tax

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-allesgut-primary"></div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>Kasse - AllesGut Shop</title>
      </Head>

      <Toaster position="top-right" />

      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <button
            onClick={() => router.push('/')}
            className="text-allesgut-primary hover:underline mb-6 flex items-center gap-2"
          >
            ← Zurück zum Shop
          </button>

          <h1 className="text-3xl font-bold text-gray-800 mb-8">Kasse</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Persönliche Daten</h2>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vorname *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nachname *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4">Lieferadresse</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Straße und Hausnummer *
                    </label>
                    <input
                      type="text"
                      name="street"
                      required
                      value={formData.street}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        PLZ *
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        required
                        value={formData.postalCode}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Stadt *
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Anmerkungen (optional)
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-allesgut-primary"
                      placeholder="Besondere Lieferwünsche..."
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary text-lg py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Wird bearbeitet...' : 'Zahlungspflichtig bestellen'}
              </button>
            </form>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <h2 className="text-xl font-bold mb-4">Bestellübersicht</h2>

                <div className="space-y-3 mb-4">
                  {cart.items.map(item => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span className="text-gray-700">
                        {item.product?.name} × {item.quantity}
                      </span>
                      <span className="font-medium">
                        €{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Zwischensumme:</span>
                    <span>€{cart.subtotal.toFixed(2)}</span>
                  </div>

                  {cart.discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Rabatt:</span>
                      <span>-€{cart.discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span>Versand:</span>
                    <span>{shipping === 0 ? 'GRATIS' : `€${shipping.toFixed(2)}`}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span>MwSt. (19%):</span>
                    <span>€{tax.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t">
                    <span className="font-bold text-lg">Gesamt:</span>
                    <span className="font-bold text-2xl text-allesgut-primary">
                      €{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {shipping > 0 && (
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    Noch €{(50 - (cart.subtotal - cart.discount)).toFixed(2)} bis zum kostenlosen Versand
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
