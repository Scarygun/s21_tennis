import { TennisPairingApp } from "@/components/tennis-pairing-app"
import Head from "next/head"

export default function Home() {
  return (
    <>
    <Head>
        <link rel="icon" type="image/png" href="/logo.png" />
      </Head>
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <TennisPairingApp />
    </main>
    </>

  )
}
