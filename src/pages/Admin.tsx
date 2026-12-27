
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import AddVehicleForm from '@/components/admin/AddVehicleForm'
import DealershipSettingsForm from '@/components/admin/DealershipSettingsForm'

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
  trim: string | null
  description: string | null
}

const ease = [0.22, 1, 0.36, 1] as const

const pageVariants = {
  initial: { opacity: 0, y: 18, filter: 'blur(5px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -12, filter: 'blur(3px)' },
}

const stagger = {
  animate: {
    transition: { staggerChildren: 0.09, delayChildren: 0.08 },
  },
}

const rise = {
  initial: { opacity: 0, y: 24 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
}

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [checking, setChecking] = useState(true)

  const [page, setPage] = useState<
    'dashboard' | 'inventory' | 'add-vehicle' | 'edit-vehicle' | 'settings'
  >('dashboard')

  const [selectedVehicle, setSelectedVehicle] = useState<VehicleRow | null>(null)
  const [actionError, setActionError] = useState('')
  const [vehicles, setVehicles] = useState<VehicleRow[]>([])
  const [loadingVehicles, setLoadingVehicles] = useState(false)
  const [vehicleError, setVehicleError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const toggleVehicleStatus = async (vehicle: VehicleRow) => {
    if (!supabase) return

    setActionError('')

    const newStatus = vehicle.status === 'sold' ? 'available' : 'sold'

    const { error } = await supabase
      .from('vehicles')
      .update({ status: newStatus })
      .eq('id', vehicle.id)

    if (error) {
      setActionError(error.message)
      return
    }

    setRefreshKey(value => value + 1)
  }

  const deleteVehicle = async (vehicle: VehicleRow) => {
    if (!supabase) return

    const confirmed = window.confirm(
      `Are you sure you want to delete ${vehicle.brand} ${vehicle.model}?`
    )

    if (!confirmed) return

    setActionError('')

    const { error } = await supabase
      .from('vehicles')
      .delete()
      .eq('id', vehicle.id)

    if (error) {
      setActionError(error.message)
      return
    }

    setRefreshKey(value => value + 1)
  }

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

    if (!client || !session || !isAdmin || page !== 'inventory') {
      return
    }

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
  }, [session, isAdmin, page, refreshKey])

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut()
  }

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(price)

  if (!supabase) {
    return (
      <main className="min-h-screen bg-obsidian p-10 text-white">
        Supabase configuration is missing.
      </main>
    )
  }

  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.75, ease }}>
      <main className="min-h-screen overflow-hidden bg-obsidian text-platinum">
        <header className="relative z-10 border-b border-white/[0.09] bg-obsidian/90 px-6 py-6 backdrop-blur-xl md:px-12">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between">
            <a
              href="/"
              className="group text-lg font-semibold tracking-[0.3em] text-white"
            >
              AUTOSAT
              <span className="text-ember transition-colors duration-500 group-hover:text-teal">
                .
              </span>
            </a>

            <span className="text-[10px] uppercase tracking-[0.28em] text-titanium">
              Digital Showroom
            </span>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-px origin-left bg-teal"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease }}
          />
        </header>

        <AnimatePresence mode="wait">
          {checking ? (
            <motion.section
              key="checking"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex min-h-[75vh] items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  className="mx-auto mb-5 h-px w-20 origin-left bg-ember"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    repeatType: 'reverse',
                    ease,
                  }}
                />

                <p className="text-[10px] tracking-[0.32em] text-titanium">
                  VERIFYING ACCESS
                </p>
              </div>
            </motion.section>
          ) : !session ? (
            <motion.section
              key="login"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.7, ease }}
              className="flex min-h-[80vh] items-center justify-center px-5 py-16"
            >
              <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="w-full max-w-md"
              >
                <motion.p
                  variants={rise}
                  className="mb-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ember"
                >
                  <span className="h-px w-9 bg-ember" />
                  Restricted access
                </motion.p>

                <motion.h1
                  variants={rise}
                  className="mb-3 font-serif text-5xl font-light leading-none text-white md:text-6xl"
                >
                  Welcome <span className="text-titanium">back.</span>
                </motion.h1>

                <motion.p
                  variants={rise}
                  className="mb-10 text-sm leading-7 text-titanium"
                >
                  Sign in to access your AutoSat management workspace.
                </motion.p>

                <motion.div
                  variants={rise}
                  className="rounded-sm border border-white/[0.09] bg-midnight/70 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl md:p-8"
                >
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
                            brand: '#087E7D',
                            brandAccent: '#F05232',
                            inputBackground: '#080F1C',
                            inputBorder: 'rgba(255,255,255,0.14)',
                            inputText: '#C1CBD8',
                            inputLabelText: '#8996A8',
                          },
                          radii: {
                            inputBorderRadius: '2px',
                            buttonBorderRadius: '2px',
                          },
                        },
                      },
                    }}
                  />
                </motion.div>

                <motion.p
                  variants={rise}
                  className="mt-8 text-center text-[9px] tracking-[0.28em] text-titanium/60"
                >
                  AUTOSAT MANAGEMENT PORTAL
                </motion.p>
              </motion.div>
            </motion.section>
          ) : !isAdmin ? (
            <motion.section
              key="restricted"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="flex min-h-[70vh] items-center justify-center p-6 text-center"
            >
              <div>
                <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-ember">
                  Access denied
                </p>

                <h1 className="mb-3 font-serif text-4xl font-light text-white">
                  Restricted access.
                </h1>

                <p className="mb-7 text-sm text-titanium">
                  This account does not have administrator privileges.
                </p>

                <button
                  onClick={signOut}
                  className="text-xs uppercase tracking-[0.2em] text-teal transition-colors hover:text-ember"
                >
                  Sign out
                </button>
              </div>
            </motion.section>
          ) : page === 'settings' ? (
            <motion.section
              key="settings"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-20"
            >
              <DealershipSettingsForm
                onBack={() => setPage('dashboard')}
              />
            </motion.section>
          ) : page === 'inventory' ? (
            <motion.section
              key="inventory"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.65, ease }}
              className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-20"
            >
              <motion.button
                onClick={() => setPage('dashboard')}
                whileHover={{ x: -5, color: '#F05232' }}
                className="mb-12 text-[10px] uppercase tracking-[0.24em] text-teal transition-colors"
              >
                ← Back to Dashboard
              </motion.button>

              <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
              >
                <div>
                  <motion.p
                    variants={rise}
                    className="mb-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ember"
                  >
                    <span className="h-px w-9 bg-ember" />
                    Inventory management
                  </motion.p>

                  <motion.h1
                    variants={rise}
                    className="font-serif text-5xl font-light leading-none text-white md:text-7xl"
                  >
                    Vehicle <span className="text-titanium">Inventory.</span>
                  </motion.h1>

                  <motion.p
                    variants={rise}
                    className="mt-5 text-sm text-titanium"
                  >
                    View and manage vehicles in your showroom.
                  </motion.p>
                </div>

                <motion.button
                  variants={rise}
                  onClick={() => setRefreshKey(value => value + 1)}
                  whileHover={{
                    y: -3,
                    borderColor: '#087E7D',
                    color: '#C1CBD8',
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="border border-white/15 px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-titanium transition-colors"
                >
                  Refresh inventory ↗
                </motion.button>
              </motion.div>

              {actionError && (
                <div className="mb-7 border border-ember/30 bg-ember/[0.06] p-4 text-sm text-ember">
                  {actionError}
                </div>
              )}

              {loadingVehicles ? (
                <div className="flex min-h-56 flex-col items-center justify-center">
                  <motion.div
                    className="mb-5 h-px w-16 origin-left bg-teal"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease,
                    }}
                  />

                  <p className="text-[10px] tracking-[0.3em] text-titanium">
                    LOADING INVENTORY
                  </p>
                </div>
              ) : vehicleError ? (
                <motion.div
                  variants={rise}
                  initial="initial"
                  animate="animate"
                  className="border border-ember/30 bg-ember/[0.06] p-6 text-sm text-ember"
                >
                  Could not load vehicles: {vehicleError}
                </motion.div>
              ) : vehicles.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease }}
                  className="relative overflow-hidden border border-white/[0.09] bg-midnight/55 px-6 py-20 text-center"
                >
                  <motion.div
                    className="absolute left-1/2 top-0 h-px w-32 -translate-x-1/2 bg-teal"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.2, delay: 0.3, ease }}
                  />

                  <p className="mb-5 text-[9px] uppercase tracking-[0.32em] text-ember">
                    No listings yet
                  </p>

                  <h2 className="font-serif text-3xl font-light text-white md:text-4xl">
                    Your inventory is empty.
                  </h2>

                  <p className="mt-4 text-sm text-titanium">
                    Vehicles added to your dealership will appear here.
                  </p>
                </motion.div>
              ) : (
                <>
                  <p className="mb-7 text-[10px] uppercase tracking-[0.22em] text-titanium">
                    {vehicles.length} vehicle
                    {vehicles.length === 1 ? '' : 's'} found
                  </p>

                  <motion.div
                    variants={stagger}
                    initial="initial"
                    animate="animate"
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                  >
                    {vehicles.map(vehicle => (
                      <motion.article
                        key={vehicle.id}
                        variants={rise}
                        whileHover={{
                          y: -7,
                          borderColor: 'rgba(8,126,125,0.65)',
                        }}
                        transition={{ duration: 0.65, ease }}
                        className="group overflow-hidden border border-white/[0.09] bg-midnight/55"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                          {vehicle.images?.[0] ? (
                            <motion.img
                              src={vehicle.images[0]}
                              alt={`${vehicle.brand} ${vehicle.model}`}
                              className="h-full w-full object-cover"
                              whileHover={{ scale: 1.055 }}
                              transition={{ duration: 1.1, ease }}
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-[9px] uppercase tracking-[0.25em] text-titanium/50">
                              No vehicle image
                            </div>
                          )}

                          <span className="absolute left-4 top-4 bg-obsidian/80 px-3 py-2 text-[9px] uppercase tracking-[0.18em] text-platinum backdrop-blur">
                            {vehicle.status}
                          </span>
                        </div>

                        <div className="p-6">
                          <p className="mb-4 text-[9px] uppercase tracking-[0.24em] text-teal">
                            {vehicle.year}
                            <span className="px-2 text-titanium">/</span>
                            {vehicle.body_type}
                          </p>

                          <h2 className="font-serif text-2xl font-light text-white transition-colors duration-500 group-hover:text-platinum">
                            {vehicle.brand} {vehicle.model}
                          </h2>

                          <p className="mt-3 text-lg text-ember">
                            {formatPrice(Number(vehicle.price_ngn))}
                          </p>

                          <div className="mt-6 space-y-2 border-t border-white/[0.09] pt-5 text-xs text-titanium">
                            <p>
                              Mileage:{' '}
                              {vehicle.mileage_km?.toLocaleString() ??
                                'Not specified'}{' '}
                              km
                            </p>
                            <p>Transmission: {vehicle.transmission}</p>
                            <p>Fuel: {vehicle.fuel_type}</p>
                          </div>

                          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.09] pt-5">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedVehicle(vehicle)
                                setPage('edit-vehicle')
                              }}
                              className="border border-teal/50 px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-teal transition hover:bg-teal hover:text-white"
                            >
                              Edit Vehicle
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleVehicleStatus(vehicle)}
                              className="border border-white/15 px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-platinum transition hover:border-ember hover:text-ember"
                            >
                              {vehicle.status === 'sold'
                                ? 'Mark Available'
                                : 'Mark Sold'}
                            </button>

                            <button
                              type="button"
                              onClick={() => deleteVehicle(vehicle)}
                              className="col-span-2 border border-red-500/30 px-4 py-3 text-[10px] uppercase tracking-[0.15em] text-red-400 transition hover:bg-red-500 hover:text-white"
                            >
                              Delete Vehicle
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </motion.div>
                </>
              )}
            </motion.section>
          ) : page === 'add-vehicle' ? (
            <motion.section
              key="add-vehicle"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-20"
            >
              <AddVehicleForm
                onCancel={() => setPage('dashboard')}
                onSuccess={() => {
                  setPage('inventory')
                  setRefreshKey(value => value + 1)
                }}
              />
            </motion.section>
          ) : page === 'edit-vehicle' && selectedVehicle ? (
            <motion.section
              key="edit-vehicle"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-20"
            >
              <AddVehicleForm
                vehicle={selectedVehicle}
                onCancel={() => {
                  setSelectedVehicle(null)
                  setPage('inventory')
                }}
                onSuccess={() => {
                  setSelectedVehicle(null)
                  setPage('inventory')
                  setRefreshKey(value => value + 1)
                }}
              />
            </motion.section>
          ) : (
            <motion.section
              key="dashboard"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.65, ease }}
              className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:px-20"
            >
              <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="mb-16 flex flex-col gap-7 md:flex-row md:items-end md:justify-between"
              >
                <div>
                  <motion.p
                    variants={rise}
                    className="mb-5 flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ember"
                  >
                    <span className="h-px w-9 bg-ember" />
                    AutoSat management
                  </motion.p>

                  <motion.h1
                    variants={rise}
                    className="font-serif text-5xl font-light leading-none text-white md:text-7xl"
                  >
                    Admin <span className="text-titanium">Workspace.</span>
                  </motion.h1>

                  <motion.p
                    variants={rise}
                    className="mt-5 text-sm text-titanium"
                  >
                    Manage your inventory and dealership operations.
                  </motion.p>
                </div>

                <motion.button
                  variants={rise}
                  onClick={signOut}
                  whileHover={{
                    y: -3,
                    borderColor: '#F05232',
                    color: '#F05232',
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="border border-white/15 px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-titanium transition-colors"
                >
                  Sign out
                </motion.button>
              </motion.div>

              <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="grid gap-px border border-white/[0.09] bg-white/[0.09] md:grid-cols-3"
              >
                <motion.button
                  variants={rise}
                  onClick={() => setPage('inventory')}
                  whileHover={{ backgroundColor: '#1A3048' }}
                  whileTap={{ scale: 0.99 }}
                  className="group min-h-64 bg-midnight p-8 text-left transition-colors duration-500 md:p-9"
                >
                  <div className="mb-14 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.25em] text-ember">
                      01 / INVENTORY
                    </span>

                    <motion.span
                      whileHover={{ x: 5, y: -5 }}
                      className="text-xl text-teal"
                    >
                      ↗
                    </motion.span>
                  </div>

                  <h2 className="font-serif text-3xl font-light text-white transition-colors duration-500 group-hover:text-platinum">
                    Vehicle Inventory
                  </h2>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-titanium">
                    Manage your showroom listings and vehicle details.
                  </p>

                  <p className="mt-8 text-[9px] tracking-[0.25em] text-teal opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    OPEN INVENTORY
                  </p>
                </motion.button>

                <motion.button
                  variants={rise}
                  onClick={() => setPage('add-vehicle')}
                  whileHover={{ backgroundColor: '#1A3048' }}
                  whileTap={{ scale: 0.99 }}
                  className="group min-h-64 w-full bg-midnight/80 p-8 text-left transition-colors duration-300 md:p-9"
                >
                  <div className="mb-14 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.25em] text-titanium">
                      02 / LISTINGS
                    </span>
                    <span className="text-xl text-teal">＋</span>
                  </div>

                  <h2 className="font-serif text-3xl font-light text-white">
                    Add New Vehicle
                  </h2>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-titanium">
                    Introduce a vehicle to your showroom.
                  </p>

                  <p className="mt-8 text-[9px] tracking-[0.25em] text-teal">
                    ADD VEHICLE →
                  </p>
                </motion.button>

                <motion.button
                  variants={rise}
                  onClick={() => setPage('settings')}
                  whileHover={{ backgroundColor: '#1A3048' }}
                  whileTap={{ scale: 0.99 }}
                  className="group min-h-64 w-full bg-midnight/80 p-8 text-left transition-colors duration-300 md:p-9"
                >
                  <div className="mb-14 flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.25em] text-titanium">
                      03 / WORKSPACE
                    </span>
                    <span className="text-xl text-teal">⚙</span>
                  </div>

                  <h2 className="font-serif text-3xl font-light text-white">
                    Dealership Settings
                  </h2>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-titanium">
                    Manage your dealership details, contact information and social links.
                  </p>

                  <p className="mt-8 text-[9px] tracking-[0.25em] text-teal">
                    OPEN SETTINGS →
                  </p>
                </motion.button>
              </motion.div>

              <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="mt-14 border-t border-white/[0.09] pt-8"
              >
                <p className="text-[9px] tracking-[0.28em] text-titanium/60">
                  AUTOSAT <span className="px-2 text-ember">·</span>
                  SATISFYING AUTOMOBILE DESIRES
                </p>
              </motion.footer>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  )
}
