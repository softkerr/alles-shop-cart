import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'

export default function OrderSuccess() {
  const router = useRouter()
  const { orderNumber } = router.query
  const [countdown, setCountdown] = useState(10)

  useEffect(() => {
    if (!orderNumber) {
      router.push('/')
      return
    }

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          router.push('/')
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [orderNumber, router])

  return (
    <>
      <Head>
        <title>Bestellung erfolgreich - AllesGut Shop</title>
      </Head>

      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Vielen Dank!
          </h1>
          
          <p className="text-gray-600 mb-6">
            Ihre Bestellung wurde erfolgreich aufgegeben.
          </p>

          {orderNumber && (
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-600 mb-1">Bestellnummer:</p>
              <p className="text-xl font-bold text-allesgut-primary">
                {orderNumber}
              </p>
            </div>
          )}

          <p className="text-sm text-gray-600 mb-6">
            Sie erhalten in Kürze eine Bestätigungs-E-Mail mit allen Details zu Ihrer Bestellung.
          </p>

          <Link href="/" className="btn-primary inline-block mb-4">
            Zurück zum Shop
          </Link>

          <p className="text-xs text-gray-500">
            Sie werden in {countdown} Sekunden automatisch weitergeleitet...
          </p>
        </div>
      </main>
    </>
  )
}
