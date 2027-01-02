import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './theme.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  return <main className="grid min-h-screen bg-[#f4f4f2] lg:grid-cols-[1.05fr_.95fr]">
    <section className="relative hidden overflow-hidden bg-[#19191e] p-10 text-white lg:flex lg:flex-col lg:justify-between xl:p-14">
      <div className="pointer-events-none absolute -right-28 -bottom-32 size-[480px] rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-12 -bottom-16 size-[320px] rounded-full border border-white/10" />
      <a href="/" className="relative z-10 w-fit font-display text-xl font-bold tracking-tight">Portfolio<span className="text-slate-400">.admin</span></a>
      <div className="relative z-10 max-w-xl pb-6">
        <span className="font-mono text-[11px] uppercase tracking-[2px] text-slate-400">CONTENT MANAGEMENT</span>
        <h1 className="mt-5 font-display text-[clamp(42px,5vw,72px)] font-bold leading-[.98] tracking-[-.055em]">Atur cerita.<br />Bangun jejak.</h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-slate-300">Ruang pengelolaan konten portfolio Rafli Radiansyah.</p>
      </div>
      <p className="relative z-10 font-mono text-[10px] tracking-wide text-slate-500">DASHBOARD · PORTFOLIO</p>
    </section>

    <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-12 xl:px-20">
      <header className="flex items-center justify-between lg:justify-end">
        <a href="/" aria-label="Portfolio homepage" className="font-display text-lg font-bold tracking-tight lg:hidden">Portfolio<span className="text-slate-500">.admin</span></a>
        <a href="/" className="text-xs font-semibold text-slate-600 transition hover:text-slate-950">← Kembali ke portfolio</a>
      </header>
      <div className="mx-auto flex w-full max-w-[410px] flex-1 flex-col justify-center py-12">
        <span className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[2px] text-slate-500">Dashboard access</span>
        <h2 className="font-display text-4xl font-bold tracking-tight">Selamat datang</h2>
        <p className="mt-2 text-sm text-slate-600">Masuk untuk mengelola konten portfolio.</p>
        <form onSubmit={event => event.preventDefault()} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold text-slate-800">Email
            <input type="email" autoComplete="username" placeholder="nama@email.com" className="mt-2 block h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-4 focus:ring-slate-900/8" />
          </label>
          <label className="block text-sm font-semibold text-slate-800">Password
            <span className="relative mt-2 block"><input type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Masukkan password" className="block h-12 w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-16 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-4 focus:ring-slate-900/8" /><button type="button" aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)} className="absolute inset-y-0 right-3 text-xs font-semibold text-slate-500 hover:text-slate-900">{showPassword ? 'Sembunyikan' : 'Lihat'}</button></span>
          </label>
          <div className="flex items-center justify-between gap-3 text-xs">
            <label className="flex items-center gap-2 text-slate-600"><input type="checkbox" className="size-4 accent-slate-900" />Ingat saya</label>
            <span className="text-slate-500">Lupa password? Hubungi admin.</span>
          </div>
          <button type="submit" className="mt-2 h-12 w-full rounded-lg bg-slate-900 px-4 text-sm font-bold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-slate-900">Masuk</button>
        </form>
        <p className="mt-5 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-center text-xs text-slate-500">Tampilan login saja. Autentikasi belum terhubung.</p>
      </div>
      <footer className="text-center font-mono text-[10px] tracking-wide text-slate-500">© 2027 RAFLI RADIANSYAH</footer>
    </section>
  </main>
}

createRoot(document.getElementById('login-root')).render(<Login />)
