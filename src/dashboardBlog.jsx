import { useRef, useState } from 'react'
import { articles as initialArticles } from './data'

const categories = { linux: 'Linux', homelab: 'Homelab', career: 'Karier', ai: 'AI', developer: 'Developer' }
const slug = title => title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const blank = { categories: [], title: '', description: '' }
const input = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-slate-800 focus:ring-3 focus:ring-slate-900/10'
const label = 'block text-sm font-semibold text-slate-800'
const seed = initialArticles.map(([tags, , title, description], index) => ({ id: `seed-blog-${index}`, categories: tags.split(' '), title, description, url: `/${slug(title)}` }))

export default function BlogManager() {
  const [items, setItems] = useState(seed)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [draft, setDraft] = useState(blank)
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')
  const dialog = useRef(null)
  const filtered = items.filter(item => `${item.categories.map(category => categories[category]).join(' ')} ${item.title} ${item.description} ${item.url}`.toLowerCase().includes(query.trim().toLowerCase()))
  const pageCount = Math.max(1, Math.ceil(filtered.length / 10))
  const visible = filtered.slice((page - 1) * 10, page * 10)

  function reset() {
    setDraft(blank)
    setEditing(null)
    setError('')
  }

  function open(item) {
    setDraft(item ? { categories: [...item.categories], title: item.title, description: item.description } : blank)
    setEditing(item?.id ?? null)
    setError('')
    dialog.current.showModal()
  }

  function save(event) {
    event.preventDefault()
    if (!draft.categories.length || !draft.title.trim() || !draft.description.trim()) return
    const title = draft.title.trim()
    const url = `/${slug(title)}`
    if (items.some(item => item.url === url && item.id !== editing)) {
      setError('Judul menghasilkan URL yang sudah dipakai. Ubah judul agar URL unik.')
      return
    }
    const record = { ...draft, id: editing ?? crypto.randomUUID(), title, description: draft.description.trim(), url }
    setItems(current => editing ? current.map(item => item.id === editing ? record : item) : [record, ...current])
    setQuery('')
    setPage(1)
    dialog.current.close()
    reset()
  }

  function remove(item) {
    if (!window.confirm(`Hapus artikel “${item.title}” dari sesi ini?`)) return
    const next = items.filter(record => record.id !== item.id)
    setItems(next)
    const count = Math.max(1, Math.ceil(next.filter(record => `${record.categories.map(category => categories[category]).join(' ')} ${record.title} ${record.description} ${record.url}`.toLowerCase().includes(query.trim().toLowerCase())).length / 10))
    setPage(current => Math.min(current, count))
  }

  return <section aria-label="Kelola Blog" className="min-w-0">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <label className="relative block w-full max-w-sm"><span className="sr-only">Cari artikel</span><input type="search" aria-label="Cari artikel" value={query} onChange={event => { setQuery(event.target.value); setPage(1) }} placeholder="Cari kategori, judul..." className={`${input} mt-0`} /></label>
      <button type="button" onClick={() => open()} className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700 sm:w-auto">+ Tambah Blog</button>
    </div>
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto"><table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr><th className="w-14 px-4 py-3">No.</th><th className="px-4 py-3">Judul</th><th className="px-4 py-3">Kategori</th><th className="px-4 py-3">Deskripsi</th><th className="px-4 py-3">URL judul</th><th className="px-4 py-3 text-right">Aksi</th></tr></thead>
        <tbody className="divide-y divide-slate-200">{visible.map((item, index) => <tr key={item.id} className="align-middle transition-colors hover:bg-slate-50">
          <td className="px-4 py-3 font-mono text-xs text-slate-500">{String((page - 1) * 10 + index + 1).padStart(2, '0')}</td>
          <td className="max-w-56 px-4 py-3 font-semibold"><span className="line-clamp-2">{item.title}</span></td>
          <td className="px-4 py-3"><div className="flex max-w-44 flex-wrap gap-1">{item.categories.map(category => <span key={category} className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">{categories[category]}</span>)}</div></td>
          <td className="max-w-64 px-4 py-3 text-xs leading-relaxed text-slate-600"><span className="line-clamp-2">{item.description}</span></td>
          <td className="max-w-48 px-4 py-3"><a href={item.url} target="_blank" rel="noreferrer" className="block truncate text-xs text-slate-600 underline underline-offset-2 hover:text-slate-950">{item.url}</a></td>
          <td className="px-4 py-3"><div className="flex justify-end gap-1.5"><button type="button" onClick={() => open(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold hover:border-slate-800">Edit</button><button type="button" onClick={() => remove(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:border-red-700">Hapus</button></div></td>
        </tr>)}{visible.length === 0 && <tr><td colSpan="6" className="px-4 py-12 text-center text-sm text-slate-500">Artikel tidak ditemukan.</td></tr>}</tbody>
      </table></div>
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-500"><span>Menampilkan {filtered.length ? (page - 1) * 10 + 1 : 0}–{Math.min(page * 10, filtered.length)} dari {filtered.length} artikel</span><div className="flex items-center gap-2"><button type="button" disabled={page <= 1} onClick={() => setPage(current => current - 1)} className="rounded-md border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">Sebelumnya</button><span className="min-w-16 text-center font-mono">{page} / {pageCount}</span><button type="button" disabled={page >= pageCount} onClick={() => setPage(current => current + 1)} className="rounded-md border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">Berikutnya</button></div></footer>
    </div>

    <dialog ref={dialog} aria-labelledby="blog-form-title" onClose={reset} onClick={event => { if (event.target === dialog.current) dialog.current.close() }} className="fixed m-auto max-h-[min(92vh,760px)] w-[min(640px,calc(100vw-28px))] max-w-none overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/50">
      <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6"><div><h2 id="blog-form-title" className="font-display text-xl font-bold">{editing ? 'Edit artikel' : 'Tambah artikel'}</h2><p className="mt-1 text-xs text-slate-500">URL dibuat otomatis dari judul.</p></div><button type="button" aria-label="Tutup form" onClick={() => dialog.current.close()} className="grid size-8 place-items-center rounded-full text-xl text-slate-500 hover:bg-slate-100">×</button></div>
      <form onSubmit={save} className="space-y-4 p-5 sm:p-6">
        {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <fieldset><legend className={label}>Kategori <span className="font-normal text-slate-500">(pilih satu atau lebih)</span></legend><div className="mt-2 flex flex-wrap gap-2">{Object.entries(categories).map(([key, name]) => <label key={key} className="cursor-pointer"><input className="peer sr-only" type="checkbox" checked={draft.categories.includes(key)} onChange={event => setDraft({ ...draft, categories: event.target.checked ? [...draft.categories, key] : draft.categories.filter(value => value !== key) })} /><span className="block rounded-full border border-slate-300 px-3 py-1.5 text-xs transition peer-checked:border-slate-900 peer-checked:bg-slate-900 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-slate-900">{name}</span></label>)}</div>{!draft.categories.length && <p className="mt-1 text-[11px] text-slate-500">Pilih minimal satu kategori.</p>}</fieldset>
        <label className={label}>Judul<input className={input} required maxLength={160} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} placeholder="Judul artikel" /></label>
        <label className={label}>Deskripsi<textarea className={`${input} min-h-28 resize-y`} required maxLength={500} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} placeholder="Ringkasan artikel" /><span className="mt-1 block text-right text-[11px] font-normal text-slate-500">{draft.description.length}/500</span></label>
        <label className={label}>URL artikel<input readOnly value={draft.title.trim() ? `/${slug(draft.title.trim())}` : '/slug-judul'} className={`${input} bg-slate-50 font-mono text-xs text-slate-600`} /></label>
        <div className="flex justify-end gap-2 border-t border-slate-200 pt-4"><button type="button" onClick={() => dialog.current.close()} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Batal</button><button type="submit" disabled={!draft.categories.length} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40">{editing ? 'Simpan perubahan' : 'Tambah Blog'}</button></div>
      </form>
    </dialog>
  </section>
}
