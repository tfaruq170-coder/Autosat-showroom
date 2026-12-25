
import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from '@/lib/supabase'

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setChecking(false)
      return
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    let active = true

    const verifyAdmin = async () => {
      if (!session?.user) {
        setIsAdmin(false)
        setChecking(false)
        return
      }

      setChecking(true)

      const { data, error } = await supabase!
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

  if (!supabase) {
    return <div className="min-h-screen bg-[#080d10] text-white p-10">
      Supabase configuration is missing.
    </div>
  }

  const signOut = async () => {
  if (supabase) await supabase.auth.signOut()
}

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
            {[
              ['01', 'Vehicle Inventory', 'Manage your showroom listings.'],
              ['02', 'Add New Vehicle', 'Introduce a vehicle to your showroom.'],
              ['03', 'Dealership Settings', 'Manage your dealership workspace.'],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="group border border-white/10 bg-[#10191e] p-8 hover:border-teal-400/60 transition-all duration-500"
              >
                <p className="text-teal-400 text-sm mb-10">{number}</p>
                <h2 className="text-xl font-medium mb-3">{title}</h2>
                <p className="text-white/40 text-sm leading-6">
                  {description}
                </p>
              </div>
            ))}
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
