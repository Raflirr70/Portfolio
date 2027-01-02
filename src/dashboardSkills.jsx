import { useRef, useState } from 'react'

const groups = { category: 'Kategori', point: 'Point skill' }
const starter = {
  category: ['Backend / API', 'Frontend', 'System Analyst', 'Mobile'],
  point: ['Golang', 'Gin', 'Laravel', 'Vue.js', 'PHP', 'JS', 'Flutter', 'REST API', 'PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Docker', 'Git', 'C++', 'Java', 'System Analysis', 'Networking']
}
const input = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-800 focus:ring-3 focus:ring-slate-900/10'

export default function SkillsManager() {
  const [kind, setKind] = useState('category')
  const [items, setItems] = useState(() => Object.fromEntries(Object.entries(starter).map(([type, names]) => [type, names.map((name, index) => ({ id: `${type}-${index}`, name }))])))
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  const dialog = useRef(null)
  const records = items[kind].filter(item => item.name.toLowerCase().includes(query.trim().toLowerCase()))

  function open(item) {
    setDraft(item?.name ?? '')
    setEditing(item?.id ?? null)
    setError('')
    dialog.current.showModal()
  }

  function save(event) {
    event.preventDefault()
    const name = draft.trim()
    if (!name) return
    if (items[kind].some(item => item.name.toLowerCase() === name.toLowerCase() && item.id !== editing)) {
      setError(`${groups[kind]} sudah ada.`)
      return
    }
    const record = { id: editing ?? crypto.randomUUID(), name }
    setItems(current => ({ ...current, [kind]: editing ? current[kind].map(item => item.id === editing ? record : item) : [record, ...current[kind]] }))
    dialog.current.close()
    setDraft('')
    setEditing(null)
  }

  function remove(item) {
    if (!window.confirm(`Hapus “${item.name}” dari daftar ${groups[kind].toLowerCase()}?`)) return
    setItems(current => ({ ...current, [kind]: current[kind].filter(record => record.id !== item.id) }))
  }

  function changeKind(next) {
    setKind(next)
    setQuery('')
  }

  return <section aria-label="Kelola kategori skill dan point skill" className="min-w-0">
    <div role="tablist" aria-label="Daftar skill" className="mb-5 flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1">
      {Object.entries(groups).map(([key, name]) => <button key={key} role="tab" type="button" aria-selected={kind === key} onClick={() => changeKind(key)} className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 aria-selected:bg-slate-900 aria-selected:text-white">{name}</button>)}
    </div>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <label className="block w-full max-w-sm"><span className="sr-only">Cari {groups[kind].toLowerCase()}</span><input type="search" aria-label={`Cari ${groups[kind].toLowerCase()}`} value={query} onChange={event => setQuery(event.target.value)} placeholder={`Cari ${groups[kind].toLowerCase()}...`} className={`${input} mt-0`} /></label>
      <button type="button" onClick={() => open()} className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700 sm:w-auto">+ Tambah {groups[kind]}</button>
    </div>
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr><th className="w-16 px-4 py-3">No.</th><th className="px-4 py-3">Nama {groups[kind].toLowerCase()}</th><th className="px-4 py-3 text-right">Aksi</th></tr></thead>
        <tbody className="divide-y divide-slate-200">{records.map((item, index) => <tr key={item.id} className="hover:bg-slate-50"><td className="px-4 py-3 font-mono text-xs text-slate-500">{String(index + 1).padStart(2, '0')}</td><td className="px-4 py-3 font-semibold">{item.name}</td><td className="px-4 py-3"><div className="flex justify-end gap-2"><button type="button" onClick={() => open(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold hover:border-slate-800">Edit</button><button type="button" onClick={() => remove(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:border-red-700">Hapus</button></div></td></tr>)}{records.length === 0 && <tr><td colSpan="3" className="px-4 py-12 text-center text-sm text-slate-500">{query ? 'Data tidak ditemukan.' : `Belum ada ${groups[kind].toLowerCase()}.`}</td></tr>}</tbody>
      </table>
    </div>
    <dialog ref={dialog} aria-labelledby="skill-form-title" onClose={() => { setDraft(''); setEditing(null); setError('') }} className="fixed m-auto w-[min(440px,calc(100vw-28px))] max-w-none rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/50">
      <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4"><div><h2 id="skill-form-title" className="font-display text-xl font-bold">{editing ? 'Edit' : 'Tambah'} {groups[kind].toLowerCase()}</h2><p className="mt-1 text-xs text-slate-500">Nama wajib dan harus unik.</p></div><button type="button" aria-label="Tutup form" onClick={() => dialog.current.close()} className="grid size-8 place-items-center rounded-full text-xl text-slate-500 hover:bg-slate-100">×</button></div>
      <form onSubmit={save} className="space-y-4 p-5">
        {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <label className="block text-sm font-semibold text-slate-800">Nama<input className={input} required maxLength={kind === 'category' ? 60 : 40} value={draft} onChange={event => setDraft(event.target.value)} /></label>
        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4"><button type="button" onClick={() => dialog.current.close()} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Batal</button><button type="submit" className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700">Simpan</button></div>
      </form>
    </dialog>
  </section>
}
