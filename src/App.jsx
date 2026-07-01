function App() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-black/30 backdrop-blur">
        <div className="grid gap-10 px-8 py-12 md:grid-cols-2 md:px-12 md:py-16">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1 text-sm font-medium text-sky-200">
              React + Vite + TailwindCSS
            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
                Projecteke amade ye bo dast pekrdn.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-300 md:text-lg">
                Ema scaffoldeki nwe bo <span className="font-semibold text-white">React</span>,
                <span className="font-semibold text-white"> Vite</span> u
                <span className="font-semibold text-white"> TailwindCSS</span> amade krdwe
                ta drust bchit bo UI u featurekan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <code className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-200">
                npm run dev
              </code>
              <code className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-200">
                src/App.jsx
              </code>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-sm text-slate-400">Framework</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">React 19</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Component-based setup ba HMR u modern tooling.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-sm text-slate-400">Bundler</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Vite 8</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Dev servereki xera u buildi optimize bo production.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-sm text-slate-400">Styling</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Tailwind 4</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Vite plugin configure krawe u amade ye bo utility-first design.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <p className="text-sm text-slate-400">Next Step</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Start Coding</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Layout, components u pagekan la naw project ziad bka.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
