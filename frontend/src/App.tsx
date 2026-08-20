import { Route, Routes } from 'react-router-dom'

function HomePage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-6 text-slate-100">
      <section className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-10 shadow-2xl">
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-cyan-400 uppercase">
          ImpactHub
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Vite + React is ready</h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">
          Tailwind, routing, server-state management, and API access are configured.
        </p>
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

export default App
