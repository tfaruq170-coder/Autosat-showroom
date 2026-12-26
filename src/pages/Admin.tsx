
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from '@/lib/supabase'

type VehicleRow = {
  id: string
  brand: string
  model: string
  year: number
  price_ngn: number
  mileage_km: number | null
  body_type: string
  transmission: string
  fuel_type: string
  status: string
  images: string[] | null
}

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [checking, setChecking] = useState(true)
  const [page, setPage] = useState<'dashboard' | 'inventory'>('dashboard')
  const [vehicles, setVehicles] = useState<VehicleRow[]>([])
  const [loadingVehicles, setLoadingVehicles] = useState(false)
  const [vehicleError, setVehicleError] = useState('')

  useEffect(() => {
    if (!supabase) {
      setChecking(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => setSession(newSession)
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    let active = true

    const verifyAdmin = async () => {
      const client = supabase

      if (!client || !session?.user) {
        setIsAdmin(false)
        setChecking(false)
        return
      }

      setChecking(true)

      const { data, error } = await client
        .from('admin_users')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle()

      if (active) {
        setIsAdmin(!error && !!data)
        setChecking(false)
      }
    }

    verifyAdmin()

    return () => {
      active = false
    }
  }, [session])

  useEffect(() => {
    const client = supabase
    if (!client || !session || !isAdmin || page !== 'inventory') return

    let active = true

    const loadVehicles = async () => {
      setLoadingVehicles(true)
      setVehicleError('')

      const { data, error } = await client
        .from('vehicles')
        .select('*')
        .order('created_at', { ascending: false })

      if (!active) return

      if (error) {
        setVehicleError(error.message)
      } else {
        setVehicles((data ?? []) as VehicleRow[])
      }

      setLoadingVehicles(false)
    }

    loadVehicles()

    return () => {
      active = false
    }
  }, [session, isAdmin, page])

  if (!supabase) {
    return (
      <div className="min-h-screen bg-[#080d10] text-white p-10">
        Supabase configuration is missing.
      </div>
    )
  }

const signOut = async () => {
  if (supabase) await supabase.auth.signOut()
}

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(price)

  return (
    <main className="min-h-screen bg-[#080d10] text-[#dce4e5]">
      <header className="border-b border-white/10 px-6 md:px-12 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="/" className="tracking-[0.3em] text-lg font-semibold">
            AUTOSAT<span className="text-teal-400">.</span>
          </a>
          <span className="text-xs tracking-[0.2em] text-white/40">
            DIGITAL SHOWROOM
          </span>
        </div>
      </header>

      {checking ? (
        <div className="min-h-[70vh] flex items-center justify-center">
          <p className="text-teal-400 tracking-widest text-sm">
            VERIFYING ACCESS...
          </p>
        </div>
      ) : !session ? (
        <section className="min-h-[80vh] flex items-center justify-center px-5 py-16">
          <div className="w-full max-w-md">
            <p className="text-teal-400 text-xs tracking-[0.3em] mb-4">
              RESTRICTED ACCESS
            </p>
            <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-3">
              Welcome <span className="text-white/40">back.</span>
            </h1>
            <p className="text-white/45 text-sm mb-10">
              Sign in to access your AutoSat management workspace.
            </p>
            <div className="border border-white/10 bg-[#10191e] p-6 md:p-8 rounded-sm">
              <Auth
                supabaseClient={supabase}
                view="sign_in"
                providers={[]}
                showLinks={false}
                appearance={{
                  theme: ThemeSupa,
                  variables: {
                    default: {
                      colors: {
                        brand: '#48b9aa',
                        brandAccent: '#319b8e',
                        inputBackground: '#080d10',
                        inputBorder: '#29373b',
                        inputText: '#e0e8e9',
                        inputLabelText: '#aab7b9',
                      },
                      radii: {
                        inputBorderRadius: '3px',
                        buttonBorderRadius: '3px',
                      },
                    },
                  },
                }}
              />
            </div>
            <p className="text-center text-white/25 text-xs mt-8 tracking-wider">
              AUTOSAT MANAGEMENT PORTAL
            </p>
          </div>
        </section>
      ) : !isAdmin ? (
        <section className="min-h-[70vh] flex items-center justify-center p-6">
          <div className="text-center">
            <h1 className="text-3xl font-light mb-3">Access restricted</h1>
            <p className="text-white/45 mb-6">
              This account does not have administrator privileges.
            </p>
            <button onClick={signOut} className="text-teal-400 underline">
              Sign out
            </button>
          </div>
        </section>
      ) : page === 'inventory' ? (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <button
            onClick={() => setPage('dashboard')}
            className="text-teal-400 text-sm mb-10 hover:text-white transition-colors"
          >
            ← Back to Dashboard
          </button>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
            <div>
              <p className="text-teal-400 text-xs tracking-[0.3em] mb-4">
                INVENTORY MANAGEMENT
              </p>
              <h1 className="text-4xl md:text-5xl font-light">
                Vehicle <span className="text-white/40">Inventory.</span>
              </h1>
              <p className="text-white/45 mt-4">
                View and manage vehicles in your showroom.
              </p>
            </div>
            <button
              onClick={() => setPage('inventory')}
              className="border border-white/15 px-5 py-3 text-sm hover:border-teal-400 transition-colors"
            >
              Refresh Inventory
            </button>
          </div>

          {loadingVehicles ? (
            <p className="text-teal-400 text-sm tracking-widest py-16 text-center">
              LOADING INVENTORY...
            </p>
          ) : vehicleError ? (
            <div className="border border-red-400/30 bg-red-400/5 p-6 text-red-300">
              Could not load vehicles: {vehicleError}
            </div>
          ) : vehicles.length === 0 ? (
            <div className="border border-white/10 bg-[#10191e] p-12 text-center">
              <h2 className="text-2xl font-light mb-3">
                Your inventory is empty.
              </h2>
              <p className="text-white/40 text-sm">
                Vehicles added to your dealership will appear here.
              </p>
            </div>
          ) : (
            <>
              <p className="text-white/40 text-sm mb-6">
                {vehicles.length} vehicle{vehicles.length === 1 ? '' : 's'} found
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((vehicle) => (
                  <article
                    key={vehicle.id}
                    className="border border-white/10 bg-[#10191e] overflow-hidden"
                  >
                    <div className="aspect-[16/10] bg-[#080d10]">
                      {vehicle.images?.[0] ? (
                        <img
                          src={vehicle.images[0]}
                          alt={`${vehicle.brand} ${vehicle.model}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/20 text-xs tracking-widest">
                          NO VEHICLE IMAGE
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-center gap-3 mb-4">
                        <span className="text-xs text-teal-400 tracking-widest">
                          {vehicle.year} · {vehicle.body_type}
                        </span>
                        <span className="text-xs border border-white/15 px-2 py-1 text-white/60 uppercase">
                          {vehicle.status}
                        </span>
                      </div>

                      <h2 className="text-xl font-medium mb-2">
                        {vehicle.brand} {vehicle.model}
                      </h2>

                      <p className="text-teal-400 text-lg mb-5">
                        {formatPrice(Number(vehicle.price_ngn))}
                      </p>

                      <div className="border-t border-white/10 pt-4 space-y-2 text-sm text-white/45">
                        <p>Mileage: {vehicle.mileage_km?.toLocaleString() ?? 'Not specified'} km</p>
                        <p>Transmission: {vehicle.transmission}</p>
                        <p>Fuel: {vehicle.fuel_type}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      ) : (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
            <div>
              <p className="text-teal-400 text-xs tracking-[0.3em] mb-4">
                AUTOSAT MANAGEMENT
              </p>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight">
                Admin <span className="text-white/40">Workspace.</span>
              </h1>
              <p className="text-white/45 mt-4">
                Manage your inventory and dealership operations.
              </p>
            </div>
            <button
              onClick={signOut}
              className="border border-white/15 px-6 py-3 text-sm hover:border-teal-400 hover:text-teal-400 transition-all duration-300"
            >
              Sign out
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <button
              onClick={() => setPage('inventory')}
              className="text-left group border border-white/10 bg-[#10191e] p-8 hover:border-teal-400/60 transition-all duration-500"
            >
              <p className="text-teal-400 text-sm mb-10">01</p>
              <h2 className="text-xl font-medium mb-3">Vehicle Inventory</h2>
              <p className="text-white/40 text-sm leading-6">
                Manage your showroom listings.
              </p>
              <p className="text-teal-400 text-xs mt-8 tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                OPEN INVENTORY →
              </p>
            </button>

            <div className="border border-white/10 bg-[#10191e] p-8 opacity-70">
              <p className="text-teal-400 text-sm mb-10">02</p>
              <h2 className="text-xl font-medium mb-3">Add New Vehicle</h2>
              <p className="text-white/40 text-sm leading-6">
                Introduce a vehicle to your showroom.
              </p>
              <p className="text-white/30 text-xs mt-8 tracking-widest">
                COMING NEXT
              </p>
            </div>

            <div className="border border-white/10 bg-[#10191e] p-8 opacity-70">
              <p className="text-teal-400 text-sm mb-10">03</p>
              <h2 className="text-xl font-medium mb-3">Dealership Settings</h2>
              <p className="text-white/40 text-sm leading-6">
                Manage your dealership workspace.
              </p>
              <p className="text-white/30 text-xs mt-8 tracking-widest">
                COMING NEXT
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="text-white/30 text-xs tracking-widest">
              AUTOSAT · SATISFYING AUTOMOBILE DESIRES
            </p>
          </div>
        </section>
      )}
    </main>
  )
}
