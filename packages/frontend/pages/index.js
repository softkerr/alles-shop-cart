import { useState, useEffect } from 'react'
import Head from 'next/head'
import { Toaster, toast } from 'react-hot-toast'
import Cart from '../components/Cart'
import ProductList from '../components/ProductList'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import { productsAPI, cartAPI } from '../lib/api'

export default function Home() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [cart, setCart] = useState({ items: [], subtotal: 0, total: 0, itemCount: 0 })
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  // Fetch products
  useEffect(() => {
    fetchProducts()
    fetchCart()
  }, [])

  // Filter products when category or search changes
  useEffect(() => {
    filterProducts()
  }, [products, selectedCategory, searchTerm])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const data = await productsAPI.getAll()
      setProducts(data.products || [])
    } catch (err) {
      toast.error('Fehler beim Laden der Produkte')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const fetchCart = async () => {
    try {
      const data = await cartAPI.get()
      setCart(data)
    } catch (err) {
      console.error('Error fetching cart:', err)
    }
  }

  const filterProducts = () => {
    let filtered = [...products]

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredProducts(filtered)
  }

  const addToCart = async (product) => {
    try {
      const data = await cartAPI.add(product._id, 1)
      setCart(data)
      toast.success(`${product.name} wurde zum Warenkorb hinzugefügt`)
    } catch (err) {
      toast.error(err.message || 'Fehler beim Hinzufügen zum Warenkorb')
    }
  }

  const updateQuantity = async (itemId, quantity) => {
    try {
      const data = await cartAPI.update(itemId, quantity)
      setCart(data)
      toast.success('Warenkorb aktualisiert')
    } catch (err) {
      toast.error(err.message || 'Fehler beim Aktualisieren')
    }
  }

  const removeFromCart = async (itemId) => {
    try {
      const data = await cartAPI.remove(itemId)
      setCart(data)
      toast.success('Artikel entfernt')
    } catch (err) {
      toast.error(err.message || 'Fehler beim Entfernen')
    }
  }

  const applyCoupon = async (code) => {
    try {
      const data = await cartAPI.applyCoupon(code)
      setCart(data)
      toast.success(data.message || 'Gutschein angewendet')
    } catch (err) {
      toast.error(err.message || 'Ungültiger Gutschein')
    }
  }

  const removeCoupon = async () => {
    try {
      const data = await cartAPI.removeCoupon()
      setCart(data)
      toast.success('Gutschein entfernt')
    } catch (err) {
      toast.error(err.message || 'Fehler')
    }
  }

  return (
    <>
      <Head>
        <title>AllesGut Shop - Warenkorb</title>
        <meta name="description" content="Effective laundry detergents shopping cart" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Toaster position="top-right" />

      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-allesgut-primary mb-2">
              AllesGut Shop
            </h1>
            <p className="text-gray-600">Effektive Waschmittel für Ihre Wäsche</p>
          </header>

          {/* Search and Filter */}
          <div className="mb-6 space-y-4">
            <SearchBar 
              value={searchTerm}
              onChange={setSearchTerm}
            />
            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ProductList 
                products={filteredProducts} 
                onAddToCart={addToCart}
                loading={loading}
              />
            </div>
            
            <div className="lg:col-span-1">
              <Cart 
                cart={cart}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeFromCart}
                onApplyCoupon={applyCoupon}
                onRemoveCoupon={removeCoupon}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
