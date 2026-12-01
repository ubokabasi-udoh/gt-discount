import * as React from 'react'
import Snowfall from 'react-snowfall'
import { Toaster } from 'sonner'
import type { ProfileCardState } from '@/api/verify'
import { Footer } from '@/components/footer'
import { Header } from '@/components/header'
import { ProfileCard } from '@/components/profile-card'
import { ValidateCode } from '@/components/validate-code'

function App() {
  const [profileState, setProfileState] = React.useState<ProfileCardState | null>(null)

  const profileKey =
    profileState?.status === 'eligible'
      ? `eligible-${profileState.data.code}-${profileState.data.transaction_ref}`
      : profileState
        ? `${profileState.status}-${profileState.code}`
        : undefined

  return (
    <div className="min-h-dvh w-full flex flex-col bg-[#0f2c38] text-[#e1c885]">
      <Snowfall
        snowflakeCount={85}
        radius={[0.8, 2.6]}
        speed={[0.5, 1.5]}
        wind={[-0.3, 0.5]}
        color="rgba(255, 255, 255, 0.65)"
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 40,
        }}
      />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#0a1e27',
            color: '#e1c885',
            border: '1px solid rgba(225, 200, 133, 0.25)',
          },
        }}
      />
      <Header />

      <main className="flex-1 w-full bg-[#0f2c38] text-[#e1c885]">
        <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col items-center justify-center gap-6 px-8 py-12 max-md:px-4 max-md:py-8">
          <ValidateCode
            groupSizes={[4, 4]}
            hasResult={profileState !== null}
            onResult={setProfileState}
          />
          {profileState && <ProfileCard key={profileKey} state={profileState} />}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
