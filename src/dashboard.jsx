import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { projects as initialProjects } from './data'
import ExperiencesManager from './dashboardExperiences'
import BlogManager from './dashboardBlog'
import SkillsManager from './dashboardSkills'
import './theme.css'

const skillOptions = [...new Set(initialProjects.flatMap(([, , , , , skills]) => skills))].sort()
const sections = ['Project', 'Experiences', 'Blog', 'Kategori skill']
const routeKey = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const pageFromHash = () => sections.find(name => routeKey(name) === window.location.hash.slice(1).split('/')[0]) ?? 'Project'
const experienceFromHash = () => ['education', 'certificate', 'work'].includes(window.location.hash.slice(1).split('/')[1]) ? window.location.hash.slice(1).split('/')[1] : 'education'
const experienceLabels = { education: 'Pendidikan', certificate: 'Sertifikat', work: 'Pengalaman kerja' }
const sectionIcons = {
  Project: <><rect x="3" y="3" width="7" height="7" rx="1.2" /><rect x="14" y="3" width="7" height="7" rx="1.2" /><rect x="3" y="14" width="7" height="7" rx="1.2" /><rect x="14" y="14" width="7" height="7" rx="1.2" /></>,
  Experiences: <><path d="m2 9 10-5 10 5-10 5L2 9Z" /><path d="M6 11v5c3.8 2.8 8.2 2.8 12 0v-5M22 9v6" /></>,
  Blog: <><path d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M8 13h8M8 17h8" /></>,
  'Kategori skill': <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>
}
const blank = { title: '', description: '', image: '', skills: [], url: '' }
const inputClass = 'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-slate-800 focus:ring-3 focus:ring-slate-900/10'
const labelClass = 'block text-sm font-semibold text-slate-800'
const matchesSearch = (item, query) => `${item.title} ${item.description} ${item.skills.join(' ')} ${item.url}`.toLowerCase().includes(query.trim().toLowerCase())
const seed = initialProjects.map(([url, , image, description, title, skills], index) => ({ id: `seed-${index}`, title, description, image, skills, url }))

function Dashboard() {
  const [items, setItems] = useState(seed)
  const [draft, setDraft] = useState(blank)
  const [imageFile, setImageFile] = useState(null)
  const [editing, setEditing] = useState(null)
  const [notice, setNotice] = useState('')
  const [formError, setFormError] = useState('')
  const [page, setPage] = useState(pageFromHash)
  const [experienceKind, setExperienceKind] = useState(experienceFromHash)
  const [search, setSearch] = useState('')
  const [pageNumber, setPageNumber] = useState(1)
  const formDialog = useRef(null)
  const imageInput = useRef(null)
  const preview = imageFile ? URL.createObjectURL(imageFile) : draft.image
  const filtered = items.filter(item => matchesSearch(item, search))
  const pageCount = Math.max(1, Math.ceil(filtered.length / 10))
  const visibleItems = filtered.slice((pageNumber - 1) * 10, pageNumber * 10)

  useEffect(() => {
    const syncPage = () => { setPage(pageFromHash()); setExperienceKind(experienceFromHash()) }
    window.addEventListener('popstate', syncPage)
    window.addEventListener('hashchange', syncPage)
    return () => { window.removeEventListener('popstate', syncPage); window.removeEventListener('hashchange', syncPage) }
  }, [])

  function reset() {
    setDraft(blank)
    setImageFile(null)
    if (imageInput.current) imageInput.current.value = ''
    setEditing(null)
    setFormError('')
  }

  function add() {
    reset()
    setNotice('')
    formDialog.current?.showModal()
  }

  function save(event) {
    event.preventDefault()
    if (!draft.title.trim() || !draft.description.trim() || draft.description.length > 500 || !draft.url.trim() || !draft.skills.length || (!draft.image && !imageFile)) return
    let url
    try {
      url = new URL(draft.url)
      if (url.protocol !== 'https:') throw new Error('URL harus memakai HTTPS')
    } catch {
      setFormError('Masukkan URL HTTPS yang valid.')
      return
    }
    const record = { ...draft, title: draft.title.trim(), description: draft.description.trim(), url: url.href, image: imageFile ? URL.createObjectURL(imageFile) : draft.image, id: editing ?? crypto.randomUUID() }
    setItems(current => editing ? current.map(item => item.id === editing ? record : item) : [record, ...current])
    setSearch(editing ? search : '')
    setPageNumber(1)
    setNotice('Project diperbarui di sesi ini. Belum tersimpan ke API.')
    formDialog.current?.close()
    reset()
  }

  function edit(item) {
    setDraft({ title: item.title, description: item.description, image: item.image, skills: item.skills, url: item.url })
    setImageFile(null)
    setEditing(item.id)
    setNotice('')
    setFormError('')
    formDialog.current?.showModal()
  }

  function remove(item) {
    if (!window.confirm(`Hapus project “${item.title}” dari sesi ini?`)) return
    const nextItems = items.filter(project => project.id !== item.id)
    setItems(nextItems)
    const nextPageCount = Math.max(1, Math.ceil(nextItems.filter(project => matchesSearch(project, search)).length / 10))
    setPageNumber(current => Math.min(current, nextPageCount))
    if (editing === item.id) reset()
    setNotice('Project dihapus dari sesi ini. Belum ada perubahan ke API.')
  }

  function choosePage(name) {
    window.history.pushState(null, '', name === 'Experiences' ? `#${routeKey(name)}/${experienceKind}` : `#${routeKey(name)}`)
    setPage(name)
    if (name !== 'Project') setNotice('Form halaman ini belum dibuat. Aturan input perlu dikonfirmasi dulu.')
    else setNotice('')
  }

  return <div className="grid min-h-screen grid-cols-[68px_minmax(0,1fr)] sm:grid-cols-[220px_minmax(0,1fr)]">
    <aside className="fixed inset-y-0 left-0 z-20 w-[68px] border-r border-slate-800 bg-[#19191e] px-2 py-4 text-white sm:w-[220px] sm:px-5 sm:py-5">
      <a href="/" aria-label="Portfolio admin" className="block text-center font-display text-sm font-bold tracking-tight sm:text-left sm:text-lg"><span className="sm:hidden">P.</span><span className="hidden sm:inline">Portfolio<span className="text-slate-400">.admin</span></span></a>
      <p className="mt-1 hidden font-mono text-[10px] uppercase tracking-[1.5px] text-slate-400 sm:block">Content dashboard</p>
      <nav aria-label="Kelola konten" className="mt-7 flex flex-col gap-2">
        {sections.map(name => <button key={name} type="button" title={name} aria-label={name} aria-current={page === name ? 'page' : undefined} onClick={() => choosePage(name)} className="flex items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm text-slate-300 transition hover:bg-white/8 hover:text-white aria-[current=page]:bg-white aria-[current=page]:font-semibold aria-[current=page]:text-slate-900 sm:justify-start sm:px-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-white/10 aria-[current=page]:bg-slate-200"><svg viewBox="0 0 24 24" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" className="size-[17px] fill-none stroke-current">{sectionIcons[name]}</svg></span><span className="hidden sm:inline">{name}</span>
        </button>)}
      </nav>
      <div className="absolute bottom-4 left-2 right-2 grid place-items-center rounded-lg border border-white/10 bg-white/5 p-2 text-[10px] text-slate-300 sm:bottom-5 sm:left-5 sm:right-5 sm:block sm:rounded-xl sm:p-3 sm:text-xs sm:leading-relaxed">
        <span className="sm:hidden" title="API belum terhubung">API</span>
        <span className="hidden sm:block"><strong className="mb-1 block text-white">API belum terhubung</strong>Perubahan form hanya hidup selama tab terbuka. Data portfolio publik tidak berubah.</span>
      </div>
    </aside>

    <main className="col-start-2 min-w-0 px-3 py-6 sm:px-7 sm:py-7 lg:px-10 lg:py-9">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3"><div><p className="font-mono text-[10px] font-bold uppercase tracking-[2px] text-slate-500">Kelola konten / {page}</p><h1 className="mt-1 font-display text-3xl font-bold tracking-tight">{page}</h1></div>
          {page === 'Experiences' && <div role="tablist" aria-label="Jenis experiences" className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-white p-1">
            {Object.entries(experienceLabels).map(([key, label]) => <button key={key} role="tab" type="button" aria-selected={experienceKind === key} onClick={() => { setExperienceKind(key); window.history.pushState(null, '', `#experiences/${key}`) }} className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 aria-selected:bg-slate-900 aria-selected:text-white sm:px-3 sm:text-sm">{label}</button>)}
          </div>}
        </div>
        <a href="/" className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold transition hover:border-slate-700">Lihat portfolio ↗</a>
      </header>

      {notice && <p role="status" className="mb-5 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700">{notice}</p>}
      {page === 'Project' ? <section aria-label="Daftar project" className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <label className="relative block w-full max-w-sm"><span className="sr-only">Cari project</span><svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 fill-none stroke-slate-500" strokeWidth="2"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg><input type="search" aria-label="Cari project" value={search} onChange={event => { setSearch(event.target.value); setPageNumber(1) }} placeholder="Cari judul, skill, URL..." className={`${inputClass} mt-0 pl-9`} /></label>
          <button type="button" onClick={add} className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700 sm:w-auto">+ Tambah Project</button>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="overflow-x-auto"><table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500"><tr><th className="w-14 px-4 py-3 font-semibold">No.</th><th className="px-4 py-3 font-semibold">Project</th><th className="px-4 py-3 font-semibold">Deskripsi</th><th className="px-4 py-3 font-semibold">Point skill</th><th className="px-4 py-3 font-semibold">URL</th><th className="px-4 py-3 text-right font-semibold">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-200">{visibleItems.map((item, index) => <tr key={item.id} className="align-middle transition-colors hover:bg-slate-50">
              <td className="px-4 py-3 font-mono text-xs text-slate-500">{String((pageNumber - 1) * 10 + index + 1).padStart(2, '0')}</td>
              <td className="px-4 py-3"><div className="flex min-w-48 items-center gap-3"><img src={item.image} alt="" className="size-12 shrink-0 rounded-md bg-slate-100 object-cover object-top" /><span className="max-w-52 truncate font-semibold text-slate-900">{item.title}</span></div></td>
              <td className="max-w-64 px-4 py-3 text-xs leading-relaxed text-slate-600"><span className="line-clamp-2">{item.description}</span></td>
              <td className="max-w-52 px-4 py-3"><div className="flex flex-wrap gap-1">{item.skills.map(skill => <span key={skill} className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600">{skill}</span>)}</div></td>
              <td className="max-w-40 px-4 py-3"><a href={item.url} target="_blank" rel="noreferrer" className="block truncate text-xs text-slate-600 underline underline-offset-2 hover:text-slate-950">{item.url}</a></td>
              <td className="px-4 py-3"><div className="flex justify-end gap-1.5"><button type="button" onClick={() => edit(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold hover:border-slate-800">Edit</button><button type="button" onClick={() => remove(item)} className="rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:border-red-700">Hapus</button><a href={item.url} target="_blank" rel="noreferrer" className="rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-700">Lihat</a></div></td>
            </tr>)}{visibleItems.length === 0 && <tr><td colSpan="6" className="px-4 py-12 text-center text-sm text-slate-500">Project tidak ditemukan.</td></tr>}</tbody>
          </table></div>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-xs text-slate-500"><span>Menampilkan {filtered.length ? (pageNumber - 1) * 10 + 1 : 0}–{Math.min(pageNumber * 10, filtered.length)} dari {filtered.length} project</span><div className="flex items-center gap-2"><button type="button" disabled={pageNumber <= 1} onClick={() => setPageNumber(current => current - 1)} className="rounded-md border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">Sebelumnya</button><span className="min-w-16 text-center font-mono">{pageNumber} / {pageCount}</span><button type="button" disabled={pageNumber >= pageCount} onClick={() => setPageNumber(current => current + 1)} className="rounded-md border border-slate-300 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">Berikutnya</button></div></footer>
        </div>
        <dialog ref={formDialog} aria-labelledby="project-form-title" onClose={reset} onClick={event => { if (event.target === formDialog.current) formDialog.current.close() }} className="fixed m-auto max-h-[min(92vh,900px)] w-[min(680px,calc(100vw-28px))] max-w-none overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl backdrop:bg-slate-950/50">
          <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 sm:px-6"><div><h2 id="project-form-title" className="font-display text-xl font-bold">{editing ? 'Edit project' : 'Tambah project'}</h2><p className="mt-1 text-xs text-slate-500">Semua kolom wajib · Gambar PNG/JPG/WebP maks. 5 MB</p></div><button type="button" aria-label="Tutup form" onClick={() => formDialog.current.close()} className="grid size-8 place-items-center rounded-full text-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900">×</button></div>
          <form onSubmit={save} className="space-y-4 p-5 sm:p-6">
            {formError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>}
            <label className={labelClass}>Judul<input className={inputClass} required maxLength={120} value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} placeholder="Nama project" /></label>
            <label className={labelClass}>Deskripsi<textarea className={`${inputClass} min-h-24 resize-y`} required maxLength={500} value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} placeholder="Ringkasan project" /><span className="mt-1 block text-right text-[11px] font-normal text-slate-500">{draft.description.length}/500</span></label>
            <label className={labelClass}>Gambar<input className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-2.5 file:py-1.5 file:text-xs file:font-semibold`} ref={imageInput} type="file" accept="image/png,image/jpeg,image/webp" required={!draft.image} onChange={event => {
              const file = event.target.files?.[0]
              if (!file) return
              if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
                event.target.value = ''
                setImageFile(null)
                setFormError('Gambar harus PNG, JPG, atau WebP dan maksimal 5 MB.')
                return
              }
              setFormError('')
              setImageFile(file)
            }} />{preview && <img src={preview} alt="Preview gambar project" className="mt-2 block h-20 w-28 rounded-lg border border-slate-200 object-cover object-top" />}</label>
            <fieldset><legend className={labelClass}>Point skill <span className="font-normal text-slate-500">(pilih satu atau lebih)</span></legend><div className="mt-2 flex flex-wrap gap-2">{skillOptions.map(skill => <label key={skill} className="cursor-pointer"><input className="peer sr-only" type="checkbox" checked={draft.skills.includes(skill)} onChange={event => setDraft({ ...draft, skills: event.target.checked ? [...draft.skills, skill] : draft.skills.filter(value => value !== skill) })} /><span className="block rounded-full border border-slate-300 px-3 py-1.5 text-xs transition peer-checked:border-slate-900 peer-checked:bg-slate-900 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-slate-900">{skill}</span></label>)}</div>{draft.skills.length === 0 && <p className="mt-1 text-[11px] text-slate-500">Pilih minimal satu skill.</p>}</fieldset>
            <label className={labelClass}>URL project<input className={inputClass} type="url" inputMode="url" required pattern="https://.*" value={draft.url} onChange={event => setDraft({ ...draft, url: event.target.value })} placeholder="https://example.com" /></label>
            <div className="flex justify-end gap-2 border-t border-slate-200 pt-4"><button type="button" onClick={() => formDialog.current.close()} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold hover:bg-slate-50">Batal</button><button type="submit" disabled={!draft.skills.length} className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40">{editing ? 'Simpan perubahan' : 'Tambah project'}</button></div>
          </form>
        </dialog>
      </section> : page === 'Experiences' ? <ExperiencesManager kind={experienceKind} onKindChange={setExperienceKind} /> : page === 'Blog' ? <BlogManager /> : page === 'Kategori skill' ? <SkillsManager /> : <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><h2 className="font-display text-xl font-bold">Form {page} belum dibangun</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">Sesuai ketentuan, aturan field dan validasi perlu dikonfirmasi sebelum form halaman ini dibuat.</p></section>}
    </main>
  </div>
}

createRoot(document.getElementById('dashboard-root')).render(<Dashboard />)
